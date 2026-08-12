"use client";

import { useCalculator } from "@/components/forms/CalculatorProvider";
import { BILL_RANGE } from "@/lib/calculator";
import { formatBRL } from "@/lib/utils";

export function BillSlider() {
  const { monthlyBill, setMonthlyBill } = useCalculator();

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor="bill-slider" className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
          Sua conta média mensal
        </label>
        <span className="font-display text-2xl font-bold text-orange">{formatBRL(monthlyBill)}</span>
      </div>
      <input
        id="bill-slider"
        type="range"
        min={BILL_RANGE.min}
        max={BILL_RANGE.max}
        step={BILL_RANGE.step}
        value={monthlyBill}
        onChange={(e) => setMonthlyBill(Number(e.target.value))}
        className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line-strong accent-orange"
        aria-label="Conta de energia média mensal"
      />
      <div className="mt-1.5 flex justify-between font-mono text-[10px] text-muted-soft">
        <span>{formatBRL(BILL_RANGE.min)}</span>
        <span>{formatBRL(BILL_RANGE.max)}+</span>
      </div>
    </div>
  );
}
