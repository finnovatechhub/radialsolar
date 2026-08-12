import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProjectCard } from "@/components/solar/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projetos de Energia Solar",
  description:
    "Projetos de energia solar residencial, empresarial e rural desenvolvidos pela Radial Solar em Maringá e região.",
};

export default function ProjetosPage() {
  return (
    <div className="pb-24 pt-36 md:pb-32 md:pt-44">
      <Container>
        <SectionLabel index="Arquivo">Projetos</SectionLabel>
        <h1 className="mt-6 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl">
          Energia na vida real.
        </h1>
        <p className="mt-6 max-w-xl text-muted md:text-lg">
          Cada projeto nasce de um diagnóstico próprio. Abaixo, o registro dos sistemas
          desenvolvidos pela Radial Solar.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} className="aspect-[4/3]" />
          ))}
        </div>
      </Container>
    </div>
  );
}
