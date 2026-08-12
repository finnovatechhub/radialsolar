import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/solar/ProjectCard";
import { projects } from "@/data/projects";

export function ProjectsShowcase() {
  const [first, ...rest] = projects;

  return (
    <section id="projetos-destaque" className="relative bg-ink-soft py-24 md:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="06">Projetos</SectionLabel>
            <div className="mt-6 max-w-xl">
              <AnimatedHeadline
                as="h2"
                lines={["ENERGIA", "NA VIDA REAL."]}
                className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl"
              />
            </div>
          </div>
          <ScrollReveal delay={0.2}>
            <PremiumButton href="/projetos" variant="secondary">
              Ver todos os projetos
            </PremiumButton>
          </ScrollReveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {first && (
            <ScrollReveal className="md:row-span-2">
              <ProjectCard project={first} className="aspect-square md:aspect-auto" />
            </ScrollReveal>
          )}
          <div className="grid grid-cols-1 gap-6 md:gap-8">
            {rest.map((project, i) => (
              <ScrollReveal key={project.slug} delay={0.1 + i * 0.1}>
                <ProjectCard project={project} className="aspect-[4/3]" />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
