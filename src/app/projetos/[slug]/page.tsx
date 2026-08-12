import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { CaseStudy } from "@/components/solar/CaseStudy";
import { getProjectBySlug, projects } from "@/data/projects";
import { buildWhatsAppLink, whatsappMessageForSolution } from "@/lib/whatsapp";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const sections = [
    { label: "Desafio", text: project.challenge },
    { label: "Projeto", text: project.engineering },
    { label: "Instalação", text: project.installation },
    { label: "Resultado", text: project.result },
  ];

  return (
    <div className="pb-24 pt-36 md:pb-32 md:pt-44">
      <Container>
        <SectionLabel index={project.category}>Projeto</SectionLabel>
        <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-4 text-muted md:text-lg">{project.city}</p>

        <div className="mt-16 aspect-[16/9] overflow-hidden rounded-2xl border border-line-strong bg-surface">
          <div className="bg-grid-technical size-full opacity-30" aria-hidden="true" />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          {sections.map((s) => (
            <div key={s.label}>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-orange">
                {s.label}
              </p>
              <p className="mt-3 text-white/90 md:text-lg">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 md:mt-20">
          <CaseStudy
            billBefore={null}
            billAfter={null}
            powerKwp={project.powerKwp}
            savingsLabel={project.estimatedSavingsLabel}
            paybackLabel={null}
          />
        </div>

        <div className="mt-16 flex flex-wrap gap-4 md:mt-20">
          <PremiumButton href="/projetos" variant="secondary">
            Ver outros projetos
          </PremiumButton>
          <PremiumButton
            href={buildWhatsAppLink(whatsappMessageForSolution(project.category))}
            external
          >
            Quero um projeto assim
          </PremiumButton>
        </div>
      </Container>
    </div>
  );
}
