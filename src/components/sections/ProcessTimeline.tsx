"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { processSteps } from "@/data/process";

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.5"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="processo" className="relative bg-ink py-24 md:py-32">
      <Container>
        <SectionLabel index="05">Como funciona</SectionLabel>
        <div className="mt-6 max-w-2xl">
          <AnimatedHeadline
            as="h2"
            lines={["DA PRIMEIRA CONTA", "À PRIMEIRA GERAÇÃO."]}
            className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl"
          />
        </div>

        <div ref={containerRef} className="relative mt-20 max-w-2xl">
          <div
            className="absolute left-4 top-1 bottom-1 w-px bg-line-strong md:left-5"
            aria-hidden="true"
          />
          <motion.div
            className="absolute left-4 top-1 w-px origin-top bg-orange md:left-5"
            style={{ scaleY: lineScale, height: "calc(100% - 0.5rem)" }}
            aria-hidden="true"
          />

          <div className="space-y-12">
            {processSteps.map((step, i) => (
              <ScrollReveal key={step.code} delay={Math.min(i * 0.05, 0.3)}>
                <div className="relative flex gap-6 pl-14 md:gap-8 md:pl-16">
                  <span className="absolute left-0 top-0 flex size-8 items-center justify-center rounded-full border border-line-strong bg-ink font-mono text-[11px] text-orange md:size-10">
                    {step.code}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white md:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-muted md:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
