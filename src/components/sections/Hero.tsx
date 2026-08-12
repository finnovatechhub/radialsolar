import { RadialEnergyMark } from "@/components/ui/RadialEnergyMark";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { Container } from "@/components/ui/Container";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { company } from "@/data/company";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="bg-noise relative flex min-h-screen flex-col justify-between overflow-hidden bg-ink pb-8 pt-32 md:pb-10 md:pt-36">
      <div
        className="bg-grid-technical absolute inset-0 opacity-40"
        style={{ maskImage: "radial-gradient(ellipse 60% 55% at 55% 15%, black, transparent)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-[18%] top-1/2 -translate-y-1/2 opacity-[0.14] md:-right-[8%] md:opacity-[0.18]"
        aria-hidden="true"
      >
        <RadialEnergyMark size={780} segments={48} spin />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent"
        aria-hidden="true"
      />

      <Container className="relative flex flex-1 flex-col justify-center">
        <ScrollReveal delay={0.05}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-orange animate-pulse-slow" aria-hidden="true" />
              {company.city} — {company.state}
            </span>
            <span className="hidden h-3 w-px bg-line-strong md:block" aria-hidden="true" />
            <span>Energia Solar · Residencial · Empresarial · Rural</span>
          </div>
        </ScrollReveal>

        <div className="mt-8 max-w-4xl md:mt-10">
          <AnimatedHeadline
            as="h1"
            lines={["ENERGIA", "QUE SE PAGA."]}
            className="font-display text-[clamp(3rem,10vw,7.5rem)] font-extrabold leading-[0.92] tracking-tight"
            lineClassName={["text-white", "text-orange-energy"]}
          />
        </div>

        <ScrollReveal delay={0.55} className="mt-8 max-w-xl text-base leading-relaxed text-muted md:mt-10 md:text-lg">
          <p>
            Projetos de energia solar desenvolvidos para reduzir custos, aumentar previsibilidade e
            transformar uma despesa mensal em geração própria.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.7} className="mt-10 flex flex-wrap items-center gap-4 md:mt-12">
          <PremiumButton href="#simulador" size="lg">
            Simular minha economia
          </PremiumButton>
          <PremiumButton
            href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
            external
            variant="secondary"
            size="lg"
          >
            Falar com especialista
          </PremiumButton>
        </ScrollReveal>
      </Container>

      <Container className="relative mt-16 flex items-center justify-between">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-soft">
          <RadialEnergyMark size={16} pulse />
          Role para explorar
        </div>
        <div className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-muted-soft md:block">
          Radial Solar
        </div>
      </Container>
    </section>
  );
}
