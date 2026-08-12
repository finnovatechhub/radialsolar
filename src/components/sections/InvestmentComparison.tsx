"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Counter } from "@/components/motion/Counter";
import { Container } from "@/components/ui/Container";
import { useCalculator } from "@/components/forms/CalculatorProvider";
import { formatBRL } from "@/lib/utils";

export function InvestmentComparison() {
  const { estimate } = useCalculator();
  const milestones = estimate.projection.filter((p) => p.year !== 1);
  const max = Math.max(...milestones.map((p) => p.withoutSolar));

  return (
    <section className="relative bg-ink-soft py-24 md:py-32">
      <Container>
        <SectionLabel index="07">Investimento vs. despesa</SectionLabel>

        <div className="mt-6 max-w-2xl">
          <AnimatedHeadline
            as="h2"
            lines={["SEU DINHEIRO", "PAGA A CONTA", "OU CONSTRÓI ECONOMIA?"]}
            className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl"
          />
        </div>

        <ScrollReveal delay={0.2} className="mt-6 max-w-xl text-muted md:text-lg">
          <p>
            Enquanto investimentos financeiros buscam remuneração do capital, um sistema solar
            reduz uma despesa recorrente. O retorno acontece principalmente através da economia
            gerada — não tratamos isso como rentabilidade garantida.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 md:mt-20 md:gap-8">
          {milestones.map((m, i) => (
            <ScrollReveal
              key={m.year}
              delay={i * 0.1}
              className="rounded-2xl border border-line-strong bg-surface p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {m.year} anos
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex items-end justify-between gap-2">
                    <span className="text-xs text-muted-soft">Sem solar</span>
                    <span className="font-display text-sm font-bold text-white">
                      <Counter value={m.withoutSolar} format={formatBRL} />
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-line-strong">
                    <div
                      className="h-full rounded-full bg-white/40"
                      style={{ width: `${(m.withoutSolar / max) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-end justify-between gap-2">
                    <span className="text-xs text-muted-soft">Com solar</span>
                    <span className="font-display text-sm font-bold text-orange">
                      <Counter value={m.withSolar} format={formatBRL} />
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-line-strong">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange to-orange-energy"
                      style={{ width: `${(m.withSolar / max) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal
          delay={0.3}
          className="mt-10 max-w-md rounded-2xl border border-line-strong bg-ink p-6"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Investimento inicial estimado
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-white">
            <Counter value={estimate.estimatedSystemCost} format={formatBRL} />
          </p>
          <p className="mt-2 text-xs text-muted-soft">
            Baseado na sua conta média informada no simulador acima.
          </p>
        </ScrollReveal>
      </Container>
    </section>
  );
}
