import Link from "next/link";
import { Camera, Star, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { RadialEnergyMark } from "@/components/ui/RadialEnergyMark";
import { company, legalLinks } from "@/data/company";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

const menuLinks = [
  { href: "/#solucoes", label: "Soluções" },
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/simulador", label: "Simulador" },
  { href: "/contato", label: "Contato" },
];

const contactFields = [
  { label: "Telefone", value: company.phone },
  { label: "E-mail", value: company.email },
  { label: "Endereço", value: company.address },
  { label: "CNPJ", value: company.cnpj },
].filter((field) => Boolean(field.value));

const socialLinks = [
  { href: company.social.instagram, label: "Instagram", icon: Camera },
  { href: buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE), label: "WhatsApp", icon: MessageCircle },
  { href: company.social.googleReviewsUrl, label: "Google", icon: Star },
].filter((social) => Boolean(social.href));

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-soft">
      <div className="pointer-events-none absolute -right-32 -top-32 opacity-[0.05]">
        <RadialEnergyMark size={420} segments={40} />
      </div>

      <Container className="relative py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <RadialEnergyMark size={26} />
              <span className="font-display text-base font-bold tracking-tight text-white">
                RADIAL <span className="text-orange">SOLAR</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Energia Renovável. Maringá — Paraná.
            </p>

            {socialLinks.length > 0 && (
              <div className="mt-8 flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href as string}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex size-10 items-center justify-center rounded-full border border-line-strong text-white transition-colors hover:border-orange hover:text-orange"
                  >
                    <social.icon className="size-4" strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Menu</p>
            <ul className="mt-5 space-y-3">
              {menuLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/80 transition-colors hover:text-orange">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {contactFields.length > 0 && (
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Contato</p>
              <ul className="mt-5 space-y-3">
                {contactFields.map((field) => (
                  <li key={field.label} className="text-sm text-white/80">
                    <span className="text-muted">{field.label}: </span>
                    {field.value}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-soft md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Radial Solar. Todos os direitos reservados.</span>
          <div className="flex gap-6">
            <Link href={legalLinks.privacyPolicyHref} className="hover:text-white">
              Política de Privacidade
            </Link>
            <Link href={legalLinks.termsHref} className="hover:text-white">
              Termos
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
