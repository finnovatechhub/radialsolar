"use client";

import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { RadialEnergyMark } from "@/components/ui/RadialEnergyMark";
import { Container } from "@/components/ui/Container";
import { useCalculator } from "@/components/forms/CalculatorProvider";
import { buildWhatsAppLink, whatsappMessageForBill } from "@/lib/whatsapp";

export function FinalCTA() {
  const { monthlyBill, setMonthlyBill } = useCalculator();

  return (
    <section className="relative overflow-hidden bg-ink py-28 md:py-36">
      <div className="bg-grid-technical pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/10 blur-[160px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-12%] top-1/2 -translate-y-1/2 opacity-[0.08]"
        aria-hidden="true"
      >
        <RadialEnergyMark size={640} segments={44} spin />
      </div>

      <Container className="relative mx-auto max-w-3xl text-center">
        <AnimatedHeadline
          as="h2"
          lines={["DESCUBRA QUANTO", "DA SUA CONTA", "PODE VIRAR ECONOMIA."]}
          className="mx-auto font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl"
        />

        <div className="mx-auto mt-12 flex max-w-md flex-col items-stretch gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-3 rounded-full border border-line-strong bg-surface px-6 py-4">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">R$</span>
            <input
              type="number"
              min={0}
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Number(e.target.value) || 0)}
              className="w-full bg-transparent text-left font-display text-lg font-bold text-white focus:outline-none"
              aria-label="Conta média mensal"
            />
          </div>
          <PremiumButton href="#simulador" size="lg">
            Calcular minha economia
          </PremiumButton>
        </div>

        <div className="mt-6">
          <PremiumButton
            href={buildWhatsAppLink(whatsappMessageForBill(monthlyBill))}
            external
            variant="ghost"
          >
            ou falar no WhatsApp
          </PremiumButton>
        </div>
      </Container>
    </section>
  );
}
