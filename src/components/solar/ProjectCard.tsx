import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectCase } from "@/data/projects";

export function ProjectCard({
  project,
  className,
}: {
  project: ProjectCase;
  className?: string;
}) {
  return (
    <Link href={`/projetos/${project.slug}`} className="group block h-full">
      <div
        className={cn(
          "relative h-full min-h-64 overflow-hidden rounded-2xl border border-line-strong bg-surface transition-colors group-hover:border-orange/50",
          className
        )}
      >
        <div className="bg-grid-technical absolute inset-0 opacity-30" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent transition-opacity group-hover:from-ink/95"
          aria-hidden="true"
        />

        {project.placeholder && (
          <span className="absolute left-4 top-4 rounded-full border border-line-strong bg-ink/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted backdrop-blur-sm">
            Case em preparação
          </span>
        )}

        <ArrowUpRight
          className="absolute right-4 top-4 size-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          strokeWidth={1.75}
        />

        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-orange">
            {project.category}
          </p>
          <h3 className="mt-1 font-display text-lg font-bold text-white md:text-xl">
            {project.name}
          </h3>
          <p className="mt-1 text-xs text-muted">{project.city}</p>
        </div>
      </div>
    </Link>
  );
}
