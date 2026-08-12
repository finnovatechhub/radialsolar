"use client";

import { useState } from "react";
import { House, Building2, Tractor } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { solutions, type Solution } from "@/data/solutions";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink, whatsappMessageForSolution } from "@/lib/whatsapp";

const ICONS: Record<Solution["slug"], typeof House> = {
  residencial: House,
  empresarial: Building2,
  rural: Tractor,
};

export function SolutionsExperience() {
  const [active, setActive] = useState<Solution["slug"]>(solutions[0].slug);
  const current = solutions.find((s) => s.slug === active) ?? solutions[0];
  const Icon = ICONS[current.slug];

  return (
    <section id="solucoes" className="relative bg-ink py-24 md:py-32">
      <Container>
        <SectionLabel index="04">Soluções</SectionLabel>
        <div className="mt-6 max-w-2xl">
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Um sistema para cada tipo de operação.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-line lg:pb-0">
            {solutions.map((s) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => setActive(s.slug)}
                className={cn(
                  "flex shrink-0 items-center gap-3 whitespace-nowrap border-b-2 px-4 py-4 text-left transition-colors lg:-ml-px lg:w-full lg:border-b-0 lg:border-l-2 lg:px-6",
                  active === s.slug
                    ? "border-orange text-white"
                    : "border-transparent text-muted hover:text-white"
                )}
              >
                <span className="font-mono text-xs text-orange">{s.code}</span>
                <span className="font-display text-base font-semibold md:text-lg">
                  {s.segment}
                </span>
              </button>
            ))}
          </div>

          <ScrollReveal key={current.slug} className="relative">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_260px] md:gap-14">
              <div>
                <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
                  {current.headline}
                </h3>
                <p className="mt-4 max-w-lg text-muted md:text-lg">{current.description}</p>
                <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
                  {current.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm text-white/85">
                      <span className="size-1 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap gap-4">
                  <PremiumButton href={current.href} variant="secondary">
                    Conhecer solução {current.segment.toLowerCase()}
                  </PremiumButton>
                  <PremiumButton
                    href={buildWhatsAppLink(whatsappMessageForSolution(current.segment))}
                    external
                  >
                    Falar sobre esse projeto
                  </PremiumButton>
                </div>
              </div>

              <div className="relative hidden aspect-square items-center justify-center overflow-hidden rounded-2xl border border-line-strong bg-surface md:flex">
                <div className="bg-grid-technical absolute inset-0 opacity-30" aria-hidden="true" />
                <Icon className="relative size-16 text-orange" strokeWidth={1} />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
