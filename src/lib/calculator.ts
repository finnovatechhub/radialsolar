/**
 * Motor do simulador de economia. Todas as constantes abaixo são premissas
 * médias de engenharia usadas apenas para produzir uma ESTIMATIVA inicial —
 * nunca um orçamento. Ajustar conforme a realidade comercial/técnica da
 * Radial antes de publicar em produção.
 */
export const CALCULATOR_ASSUMPTIONS = {
  averageTariffPerKwh: 0.98,
  averageSunHoursPerDay: 5.0,
  systemPerformanceRatio: 0.78,
  systemCostPerKwp: 4200,
  averageOffsetRatio: 0.85,
  annualTariffAdjustment: 0.08,
};

export type CustomerSegment = "residencial" | "empresarial" | "rural";

export interface SavingsInput {
  monthlyBill: number;
  segment: CustomerSegment;
}

export interface YearProjection {
  year: number;
  withoutSolar: number;
  withSolar: number;
}

export interface SavingsEstimate {
  estimatedConsumptionKwh: number;
  suggestedSystemKwp: number;
  estimatedFirstYearSavings: number;
  estimatedSystemCost: number;
  projection: YearProjection[];
}

function accumulatedCost(monthlyBill: number, years: number, adjustment: number) {
  let total = 0;
  let bill = monthlyBill;
  for (let year = 0; year < years; year += 1) {
    total += bill * 12;
    bill *= 1 + adjustment;
  }
  return total;
}

export function estimateSavings({ monthlyBill }: SavingsInput): SavingsEstimate {
  const {
    averageTariffPerKwh,
    averageSunHoursPerDay,
    systemPerformanceRatio,
    systemCostPerKwp,
    averageOffsetRatio,
    annualTariffAdjustment,
  } = CALCULATOR_ASSUMPTIONS;

  const estimatedConsumptionKwh = monthlyBill / averageTariffPerKwh;
  const dailyGenerationTarget = (estimatedConsumptionKwh * averageOffsetRatio) / 30;
  const suggestedSystemKwp =
    dailyGenerationTarget / (averageSunHoursPerDay * systemPerformanceRatio);
  const estimatedSystemCost = suggestedSystemKwp * systemCostPerKwp;
  const estimatedFirstYearSavings = monthlyBill * 12 * averageOffsetRatio;

  const remainingBill = monthlyBill * (1 - averageOffsetRatio);
  const milestones = [1, 5, 10, 20];
  const projection: YearProjection[] = milestones.map((years) => ({
    year: years,
    withoutSolar: accumulatedCost(monthlyBill, years, annualTariffAdjustment),
    withSolar:
      estimatedSystemCost + accumulatedCost(remainingBill, years, annualTariffAdjustment),
  }));

  return {
    estimatedConsumptionKwh,
    suggestedSystemKwp,
    estimatedFirstYearSavings,
    estimatedSystemCost,
    projection,
  };
}

export const BILL_RANGE = {
  min: 150,
  max: 10000,
  step: 50,
  default: 650,
};
