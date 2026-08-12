"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Counter } from "@/components/motion/Counter";
import { Container } from "@/components/ui/Container";
import { BillSlider } from "@/components/forms/BillSlider";
import { useCalculator } from "@/components/forms/CalculatorProvider";
import { formatBRL } from "@/lib/utils";

export function EnergyCostProjection() {
  const { monthlyBill, estimate } = useCalculator();

  const milestones = [
    { label: "Hoje", value: monthlyBill, sub: "por mês, no ritmo atual" },
    ...estimate.projection
      .filter((p) => p.year !== 1)
      .map((p) => ({
        label: `${p.year} anos`,
        value: p.withoutSolar,
        sub: "acumulado sem geração própria",
      })),
  ];
  const max = Math.max(...milestones.map((m) => m.value));

  return (
    <section className="relative overflow-hidden bg-ink py-24 md:py-32">
      <Container>
        <SectionLabel index="02">O custo de não gerar</SectionLabel>

        <div className="mt-6 max-w-3xl">
          <AnimatedHeadline
            as="h2"
            lines={["QUANTO CUSTA", "CONTINUAR PAGANDO ENERGIA?"]}
            className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl"
          />
        </div>

        <ScrollReveal delay={0.15} className="mt-6 max-w-xl text-muted md:text-lg">
          <p>
            Uma conta de energia parece apenas uma despesa mensal. Quando você soma anos de
            consumo, ela se transforma em um dos maiores custos recorrentes do imóvel.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-2 gap-6 md:mt-20 md:grid-cols-4 md:gap-8">
          {milestones.map((m, i) => (
            <ScrollReveal key={m.label} delay={0.1 + i * 0.1} className="flex flex-col">
              <div className="relative h-36 md:h-56">
                <div
                  className="absolute inset-x-0 bottom-0 rounded-t-md bg-gradient-to-t from-orange to-orange-energy"
                  style={{ height: `${Math.max(8, (m.value / max) * 100)}%` }}
                />
              </div>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {m.label}
              </p>
              <p className="mt-1 font-display text-xl font-bold text-white md:text-2xl">
                <Counter value={m.value} format={(v) => formatBRL(v)} />
              </p>
              <p className="mt-1 text-xs text-muted-soft">{m.sub}</p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3} className="mt-16 max-w-md rounded-2xl border border-line-strong bg-surface p-6 md:mt-20">
          <BillSlider />
        </ScrollReveal>

        <p className="mt-6 max-w-xl font-mono text-[11px] uppercase tracking-[0.08em] text-muted-soft">
          Estimativa ilustrativa baseada em reajuste médio histórico de energia — não representa a
          tarifa contratual do seu imóvel.
        </p>
      </Container>
    </section>
  );
}
