"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { RadialEnergyMark } from "@/components/ui/RadialEnergyMark";
import { PremiumButton } from "@/components/ui/PremiumButton";

interface NavLink {
  href: string;
  label: string;
}

export function MobileMenu({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[70] bg-ink lg:hidden"
        >
          <div className="pointer-events-none absolute -right-28 -top-28 opacity-[0.06]">
            <RadialEnergyMark size={440} segments={40} />
          </div>

          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Menu</span>
              <button
                onClick={onClose}
                aria-label="Fechar menu"
                className="rounded-full border border-line-strong p-2.5 text-white transition-colors hover:border-orange hover:text-orange"
              >
                <X className="size-4" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1 px-6">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-line"
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-4 font-display text-4xl font-semibold text-white transition-colors hover:text-orange"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="px-6 pb-10 pt-4">
              <PremiumButton href="/contato" size="lg" className="w-full" onClick={onClose}>
                Solicitar Orçamento
              </PremiumButton>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
