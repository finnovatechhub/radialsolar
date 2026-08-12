import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { company } from "@/data/company";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Sobre a Radial Solar",
  description:
    "Conheça a filosofia por trás da Radial Solar: engenharia antes da venda, diagnóstico antes do pacote pronto.",
};

const commitments = [
  {
    title: "Sustentabilidade",
    description:
      "Cada sistema em operação é uma fração a menos de energia gerada a partir de fontes não renováveis.",
  },
  {
    title: "Economia real",
    description:
      "Não vendemos uma economia estimada e esquecida — o acompanhamento pós-instalação mostra se a geração segue dentro do previsto.",
  },
  {
    title: "Tecnologia",
    description:
      "Projetos atualizados com o que existe de mais confiável em equipamentos e engenharia disponível hoje.",
  },
  {
    title: "Qualidade",
    description:
      "Padrão técnico em cada etapa — da instalação em campo à documentação enviada à concessionária.",
  },
  {
    title: "Relacionamento",
    description: "O contato não termina na instalação. O acompanhamento faz parte do serviço.",
  },
  {
    title: "Longo prazo",
    description: "Sistemas pensados para durar décadas — não apenas para o prazo da garantia mínima.",
  },
];

export default function SobrePage() {
  return (
    <div className="pb-24 pt-36 md:pb-32 md:pt-44">
      <Container>
        <SectionLabel index="Sobre">A Radial Solar</SectionLabel>
        <div className="mt-6 max-w-3xl">
          <AnimatedHeadline
            as="h1"
            lines={["A RADIAL NASCEU PARA", "TRANSFORMAR ENERGIA", "EM AUTONOMIA."]}
            className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl"
          />
        </div>

        <ScrollReveal delay={0.2} className="mt-10 max-w-2xl space-y-5 text-muted md:text-lg">
          <p>
            Trabalhamos com um objetivo direto: reduzir a dependência de energia através de
            projetos bem executados, não de promessas genéricas.
          </p>
          <p>
            Cada sistema começa com um diagnóstico real — consumo, estrutura do imóvel e objetivo
            por trás da decisão. O dimensionamento nasce dessa análise, não de um pacote fechado
            vendido do mesmo jeito para todo mundo.
          </p>
          <p>
            Acreditamos que energia solar é, antes de tudo, uma questão de engenharia. O preço
            justo e a excelência técnica não são promessas de campanha — são o padrão que buscamos
            manter em cada etapa, da instalação ao acompanhamento depois que o sistema já está
            gerando.
          </p>
        </ScrollReveal>

        <ScrollReveal
          delay={0.3}
          className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-orange"
        >
          {company.city} — {company.state}
        </ScrollReveal>

        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
          {commitments.map((item, i) => (
            <ScrollReveal
              key={item.title}
              delay={i * 0.06}
              className="rounded-2xl border border-line-strong bg-surface p-6"
            >
              <h2 className="font-display text-lg font-bold text-white">{item.title}</h2>
              <p className="mt-2 text-sm text-muted">{item.description}</p>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-20 rounded-3xl border border-line-strong bg-surface p-10 text-center md:mt-24 md:p-16">
          <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
            Quer entender se um projeto solar faz sentido para você?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Fale com a Radial Solar — o primeiro passo é sempre um diagnóstico, não uma proposta
            fechada.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PremiumButton href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)} external size="lg">
              Falar no WhatsApp
            </PremiumButton>
            <PremiumButton href="/projetos" variant="secondary" size="lg">
              Ver projetos
            </PremiumButton>
          </div>
        </div>
      </Container>
    </div>
  );
}
