import type { Metadata } from "next";
import { MessageCircle, Camera, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "@/components/forms/ContactForm";
import { company } from "@/data/company";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a Radial Solar em Maringá — PR pelo WhatsApp ou pelo formulário.",
};

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Resposta mais rápida",
    href: buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE),
  },
  company.social.instagram && {
    icon: Camera,
    label: "Instagram",
    value: "Projetos e bastidores",
    href: company.social.instagram,
  },
  {
    icon: MapPin,
    label: "Atendimento",
    value: company.region,
    href: company.social.googleMapsUrl ?? undefined,
  },
].filter(Boolean) as { icon: typeof MessageCircle; label: string; value: string; href?: string }[];

export default function ContatoPage() {
  return (
    <div className="pb-24 pt-36 md:pb-32 md:pt-44">
      <Container>
        <SectionLabel index="Contato">Fale com a Radial</SectionLabel>
        <h1 className="mt-6 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl">
          Vamos falar sobre o seu projeto.
        </h1>
        <p className="mt-6 max-w-xl text-muted md:text-lg">
          {company.city} — {company.state}. Responda algumas perguntas rápidas ou chame a Radial
          direto no WhatsApp.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="space-y-4">
            {channels.map((channel) =>
              channel.href ? (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-line-strong bg-surface p-5 transition-colors hover:border-orange"
                >
                  <channel.icon className="size-5 shrink-0 text-orange" strokeWidth={1.75} />
                  <div>
                    <p className="font-display text-base font-bold text-white">{channel.label}</p>
                    <p className="text-sm text-muted">{channel.value}</p>
                  </div>
                </a>
              ) : (
                <div
                  key={channel.label}
                  className="flex items-center gap-4 rounded-2xl border border-line-strong bg-surface p-5"
                >
                  <channel.icon className="size-5 shrink-0 text-orange" strokeWidth={1.75} />
                  <div>
                    <p className="font-display text-base font-bold text-white">{channel.label}</p>
                    <p className="text-sm text-muted">{channel.value}</p>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="rounded-3xl border border-line-strong bg-surface p-8 md:p-10">
            <ContactForm />
          </div>
        </div>
      </Container>
    </div>
  );
}
