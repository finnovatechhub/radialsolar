"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { RadialEnergyMark } from "@/components/ui/RadialEnergyMark";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/#solucoes", label: "Soluções" },
  { href: "/projetos", label: "Projetos" },
  { href: "/#processo", label: "Como funciona" },
  { href: "/sobre", label: "Sobre" },
  { href: "/simulador", label: "Simular economia" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-line bg-ink/85 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      )}
    >
      <Container className="flex items-center justify-between py-5">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <RadialEnergyMark size={26} />
          <span className="font-display text-sm font-bold leading-none tracking-tight text-white md:text-base">
            RADIAL <span className="text-orange">SOLAR</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-[0.14em] text-muted lg:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <PremiumButton href="/contato" size="md">
            Solicitar Orçamento
          </PremiumButton>
        </div>

        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
          className="rounded-full border border-line-strong p-2.5 text-white lg:hidden"
        >
          <Menu className="size-4" />
        </button>
      </Container>

      <MobileMenu open={open} onClose={() => setOpen(false)} links={NAV_LINKS} />
    </header>
  );
}
