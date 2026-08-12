import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { brands } from "@/data/brands";

export function EquipmentSection() {
  return (
    <section className="relative bg-ink-soft py-24 md:py-32">
      <Container>
        <SectionLabel index="09">Equipamentos</SectionLabel>
        <div className="mt-6 max-w-2xl">
          <AnimatedHeadline
            as="h2"
            lines={["UM SISTEMA SOLAR", "É TÃO BOM QUANTO", "OS COMPONENTES QUE O FORMAM."]}
            className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl"
          />
        </div>

        {brands.length > 0 ? (
          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="flex items-center justify-center rounded-xl border border-line-strong bg-surface p-8"
              >
                <Image
                  src={brand.logoSrc}
                  alt={brand.name}
                  width={120}
                  height={40}
                  className="h-8 w-auto object-contain opacity-80"
                />
              </div>
            ))}
          </div>
        ) : (
          <ScrollReveal
            delay={0.2}
            className="mt-16 rounded-2xl border border-dashed border-line-strong px-8 py-12 text-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Marcas parceiras
            </p>
            <p className="mt-3 text-sm text-muted-soft">
              Equipamentos homologados serão apresentados aqui em breve.
            </p>
          </ScrollReveal>
        )}
      </Container>
    </section>
  );
}
