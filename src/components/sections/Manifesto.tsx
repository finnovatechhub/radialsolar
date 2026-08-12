import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { RadialEnergyMark } from "@/components/ui/RadialEnergyMark";

export function Manifesto() {
  return (
    <section className="relative overflow-hidden bg-ink-soft py-32 md:py-44">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05]"
        aria-hidden="true"
      >
        <RadialEnergyMark size={620} segments={40} spin />
      </div>

      <Container className="relative max-w-4xl">
        <AnimatedHeadline
          as="h2"
          lines={["NÃO INSTALAMOS", "APENAS PLACAS.", "PROJETAMOS", "INDEPENDÊNCIA ENERGÉTICA."]}
          lineClassName={["text-white", "text-white", "text-orange", "text-orange"]}
          className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl"
        />

        <ScrollReveal
          delay={0.55}
          className="mt-10 max-w-xl text-base leading-relaxed text-muted md:text-lg"
        >
          <p>
            Cada projeto começa entendendo o consumo, a estrutura e os objetivos do cliente. O
            sistema nasce do diagnóstico — não de um pacote pronto.
          </p>
        </ScrollReveal>
      </Container>
    </section>
  );
}
