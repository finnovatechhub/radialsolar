"use client";

import { useState } from "react";
import { PanelsTopLeft, Zap, Layers, ShieldCheck, Activity, PlugZap } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const COMPONENTS = [
  {
    icon: PanelsTopLeft,
    label: "Painéis",
    description: "Convertem a luz solar em energia elétrica — o ponto de partida da geração.",
  },
  {
    icon: Zap,
    label: "Inversor",
    description:
      "Transforma a energia gerada pelos painéis em corrente compatível com a rede e os equipamentos do imóvel.",
  },
  {
    icon: Layers,
    label: "Estrutura",
    description:
      "Fixação dimensionada para o tipo de telhado ou solo, resistente às condições climáticas locais.",
  },
  {
    icon: ShieldCheck,
    label: "Proteções",
    description:
      "Dispositivos elétricos que protegem o sistema e o imóvel contra sobrecargas e descargas.",
  },
  {
    icon: Activity,
    label: "Monitoramento",
    description: "Acompanhamento da geração para identificar qualquer desvio em relação ao previsto.",
  },
  {
    icon: PlugZap,
    label: "Projeto elétrico",
    description:
      "Documentação técnica que viabiliza a homologação junto à concessionária de energia.",
  },
];

export function EngineeringDiagram() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative bg-ink py-24 md:py-32">
      <Container>
        <SectionLabel index="08">Engenharia</SectionLabel>
        <div className="mt-6 max-w-2xl">
          <AnimatedHeadline
            as="h2"
            lines={["O QUE VOCÊ VÊ:", "PAINÉIS.", "O QUE EXISTE POR TRÁS:", "ENGENHARIA."]}
            lineClassName={["text-muted", "text-muted", "text-white", "text-orange"]}
            className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl"
          />
        </div>

        <p className="mt-8 max-w-lg text-sm text-muted-soft">
          Toque em cada componente para entender a função dele no sistema.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line-strong bg-line sm:grid-cols-2 lg:grid-cols-3">
          {COMPONENTS.map((item, i) => {
            const isActive = active === i;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setActive(isActive ? null : i)}
                aria-expanded={isActive}
                className={cn(
                  "flex flex-col items-start gap-4 bg-ink p-6 text-left transition-colors md:p-8",
                  isActive && "bg-surface"
                )}
              >
                <item.icon
                  className={cn("size-6 transition-colors", isActive ? "text-orange" : "text-muted")}
                  strokeWidth={1.5}
                />
                <span className="font-display text-lg font-bold text-white">{item.label}</span>
                <p
                  className={cn(
                    "text-sm leading-relaxed text-muted transition-all duration-300",
                    isActive ? "max-h-32 opacity-100" : "max-h-0 overflow-hidden opacity-0"
                  )}
                >
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
