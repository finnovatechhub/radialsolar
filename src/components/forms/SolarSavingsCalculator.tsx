"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { RadialEnergyMark } from "@/components/ui/RadialEnergyMark";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Counter } from "@/components/motion/Counter";
import { Container } from "@/components/ui/Container";
import { BillSlider } from "@/components/forms/BillSlider";
import { useCalculator } from "@/components/forms/CalculatorProvider";
import { CALCULATOR_ASSUMPTIONS } from "@/lib/calculator";
import { cn, formatBRL } from "@/lib/utils";
import { buildWhatsAppLink, whatsappMessageForEstimate } from "@/lib/whatsapp";
import type { CustomerSegment } from "@/lib/calculator";

const SEGMENTS: { id: CustomerSegment; label: string }[] = [
  { id: "residencial", label: "Residencial" },
  { id: "empresarial", label: "Empresa" },
  { id: "rural", label: "Rural" },
];

function ResultStat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">{value}</p>
    </div>
  );
}

export function SolarSavingsCalculator() {
  const { monthlyBill, segment, setSegment, city, setCity, estimate } = useCalculator();
  const twentyYears = estimate.projection.find((p) => p.year === 20);
  const twentyYearSavings = twentyYears ? twentyYears.withoutSolar - twentyYears.withSolar : 0;

  return (
    <section id="simulador" className="relative bg-ink-soft py-24 md:py-32">
      <Container>
        <SectionLabel index="03">Simulador de economia</SectionLabel>

        <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <AnimatedHeadline
              as="h2"
              lines={["QUANTO VOCÊ PODE", "ECONOMIZAR?"]}
              className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl"
            />

            <ScrollReveal delay={0.15} className="mt-6 max-w-lg text-muted md:text-lg">
              <p>
                Ajuste sua conta média e veja uma estimativa inicial do sistema indicado para o
                seu consumo.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.25} className="mt-10 space-y-8">
              <BillSlider />

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  Tipo de imóvel
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SEGMENTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSegment(s.id)}
                      className={cn(
                        "rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors",
                        segment === s.id
                          ? "border-orange bg-orange text-ink"
                          : "border-line-strong text-white hover:border-orange hover:text-orange"
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="font-mono text-xs uppercase tracking-[0.16em] text-muted"
                >
                  Cidade
                </label>
                <input
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ex.: Maringá — PR"
                  className="mt-3 w-full rounded-lg border border-line-strong bg-transparent px-4 py-3 text-sm text-white placeholder:text-muted-soft focus:border-orange focus:outline-none"
                />
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal
            delay={0.2}
            className="relative rounded-3xl border border-line-strong bg-surface p-8 md:p-10"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <RadialEnergyMark size={16} pulse />
              Estimativa em tempo real
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8">
              <ResultStat
                label="Consumo estimado"
                value={
                  <Counter
                    value={estimate.estimatedConsumptionKwh}
                    format={(v) => `${Math.round(v)} kWh`}
                  />
                }
              />
              <ResultStat
                label="Sistema indicativo"
                value={
                  <Counter
                    value={estimate.suggestedSystemKwp}
                    format={(v) => `${v.toFixed(1)} kWp`}
                  />
                }
              />
              <ResultStat
                label="Economia potencial"
                value={`até ${Math.round(CALCULATOR_ASSUMPTIONS.averageOffsetRatio * 100)}%`}
              />
              <ResultStat
                label="Economia em 1 ano"
                value={<Counter value={estimate.estimatedFirstYearSavings} format={formatBRL} />}
              />
            </div>

            <div className="mt-8 border-t border-line pt-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                Projeção de economia · 20 anos
              </p>
              <p className="mt-2 font-display text-3xl font-bold text-orange md:text-4xl">
                <Counter value={twentyYearSavings} format={formatBRL} />
              </p>
            </div>

            <p className="mt-8 text-xs leading-relaxed text-muted-soft">
              Estimativa inicial. O dimensionamento definitivo depende de análise técnica,
              consumo, localização e características do imóvel.
            </p>

            <PremiumButton
              href={buildWhatsAppLink(whatsappMessageForEstimate({ monthlyBill, segment, city }))}
              external
              size="lg"
              className="mt-8 w-full"
            >
              Receber estudo pelo WhatsApp
            </PremiumButton>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
