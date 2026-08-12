import { Star, MapPin, ShieldCheck, Activity } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { company, companyMetrics } from "@/data/company";

const items = [
  {
    icon: Star,
    label: "Avaliações Google",
    value: companyMetrics.googleRating ? companyMetrics.googleRating.toFixed(1) : "—",
    caption: companyMetrics.reviewsCount
      ? `${companyMetrics.reviewsCount} avaliações`
      : "Avaliações verificadas em breve",
  },
  {
    icon: MapPin,
    label: "Atendimento",
    value: company.region,
    caption: "Visita técnica no local",
  },
  {
    icon: ShieldCheck,
    label: "Projeto completo",
    value: "Engenharia + homologação",
    caption: "Do diagnóstico à instalação",
  },
  {
    icon: Activity,
    label: "Monitoramento",
    value: "Pós-instalação",
    caption: "Acompanhamento da geração",
  },
];

export function AuthorityStrip() {
  return (
    <section className="relative border-y border-line bg-ink-soft">
      <Container>
        <div className="grid grid-cols-2 divide-y divide-line lg:grid-cols-4 lg:divide-y-0 lg:divide-x">
          {items.map((item, i) => (
            <ScrollReveal
              key={item.label}
              delay={i * 0.08}
              y={16}
              className="flex flex-col gap-3 px-0 py-8 first:pr-6 last:pl-6 lg:px-8 lg:py-10"
            >
              <item.icon className="size-5 text-orange" strokeWidth={1.75} />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {item.label}
                </p>
                <p className="mt-2 text-lg font-semibold text-white md:text-xl">{item.value}</p>
                <p className="mt-1 text-xs text-muted-soft">{item.caption}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
