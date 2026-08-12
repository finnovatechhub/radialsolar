import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";

const PRINCIPLES = [
  "Sustentabilidade",
  "Economia real",
  "Tecnologia",
  "Qualidade",
  "Relacionamento",
  "Longo prazo",
];

export function AboutSection() {
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionLabel index="10">Sobre a Radial</SectionLabel>
            <div className="mt-6">
              <AnimatedHeadline
                as="h2"
                lines={["A RADIAL NASCEU PARA", "TRANSFORMAR ENERGIA", "EM AUTONOMIA."]}
                className="font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl"
              />
            </div>
            <ScrollReveal delay={0.3} className="mt-8 max-w-lg space-y-4 text-muted md:text-lg">
              <p>
                Trabalhamos com um objetivo direto: reduzir a dependência de energia através de
                projetos bem executados, não de promessas genéricas.
              </p>
              <p>
                Cada sistema é pensado para durar — na engenharia, no material e no acompanhamento
                depois da instalação.
              </p>
            </ScrollReveal>
            <ScrollReveal
              delay={0.4}
              className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-orange"
            >
              {company.city} — {company.state}
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2} className="flex flex-wrap content-start gap-3 lg:justify-end">
            {PRINCIPLES.map((p) => (
              <span
                key={p}
                className="rounded-full border border-line-strong px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-white/85"
              >
                {p}
              </span>
            ))}
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
