import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CalculatorProvider } from "@/components/forms/CalculatorProvider";
import { SolarSavingsCalculator } from "@/components/forms/SolarSavingsCalculator";
import { EnergyCostProjection } from "@/components/sections/EnergyCostProjection";
import { InvestmentComparison } from "@/components/sections/InvestmentComparison";

export const metadata: Metadata = {
  title: "Simulador de Economia Solar",
  description:
    "Estime seu consumo, o sistema indicativo e a economia potencial de um projeto de energia solar com a Radial Solar.",
};

export default function SimuladorPage() {
  return (
    <CalculatorProvider>
      <div className="pb-4 pt-36 md:pb-6 md:pt-44">
        <Container>
          <SectionLabel index="Simulador">Economia solar</SectionLabel>
          <h1 className="mt-6 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl">
            Descubra quanto sua conta pode virar economia.
          </h1>
        </Container>
      </div>
      <SolarSavingsCalculator />
      <EnergyCostProjection />
      <InvestmentComparison />
    </CalculatorProvider>
  );
}
