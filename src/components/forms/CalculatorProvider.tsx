"use client";

import { createContext, useContext, useMemo, useState } from "react";
import {
  BILL_RANGE,
  estimateSavings,
  type CustomerSegment,
  type SavingsEstimate,
} from "@/lib/calculator";

interface CalculatorContextValue {
  monthlyBill: number;
  setMonthlyBill: (value: number) => void;
  segment: CustomerSegment;
  setSegment: (segment: CustomerSegment) => void;
  city: string;
  setCity: (city: string) => void;
  estimate: SavingsEstimate;
}

const CalculatorContext = createContext<CalculatorContextValue | null>(null);

export function CalculatorProvider({ children }: { children: React.ReactNode }) {
  const [monthlyBill, setMonthlyBill] = useState(BILL_RANGE.default);
  const [segment, setSegment] = useState<CustomerSegment>("residencial");
  const [city, setCity] = useState("");

  const estimate = useMemo(() => estimateSavings({ monthlyBill, segment }), [monthlyBill, segment]);

  const value = useMemo(
    () => ({ monthlyBill, setMonthlyBill, segment, setSegment, city, setCity, estimate }),
    [monthlyBill, segment, city, estimate]
  );

  return <CalculatorContext.Provider value={value}>{children}</CalculatorContext.Provider>;
}

export function useCalculator() {
  const ctx = useContext(CalculatorContext);
  if (!ctx) throw new Error("useCalculator must be used within a CalculatorProvider");
  return ctx;
}
