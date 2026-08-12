"use client";

import { useState } from "react";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const inputClass =
  "w-full rounded-lg border border-line-strong bg-transparent px-4 py-3 text-sm text-white placeholder:text-muted-soft focus:border-orange focus:outline-none";
const labelClass = "font-mono text-xs uppercase tracking-[0.16em] text-muted";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    // Sem backend próprio ainda: o envio hoje monta uma mensagem para o
    // WhatsApp. Quando existir uma API de leads, trocar este bloco por uma
    // chamada real (ex.: fetch("/api/leads", { method: "POST", body: ... }))
    // mantendo os mesmos campos de estado acima.
    const summary = [
      `Nome: ${name}`,
      email && `E-mail: ${email}`,
      phone && `Telefone: ${phone}`,
      message && `Mensagem: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      buildWhatsAppLink(`Olá, encontrei a Radial Solar pelo site.\n${summary}`),
      "_blank",
      "noreferrer"
    );
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className={labelClass}>
          Nome
        </label>
        <input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Seu nome"
          className={`mt-3 ${inputClass}`}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelClass}>
            E-mail
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@email.com"
            className={`mt-3 ${inputClass}`}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Telefone / WhatsApp
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(44) 90000-0000"
            className={`mt-3 ${inputClass}`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Mensagem
        </label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Conte um pouco sobre o que você precisa"
          className={`mt-3 resize-none ${inputClass}`}
        />
      </div>

      <PremiumButton type="submit" size="lg" className="w-full sm:w-auto">
        Enviar pelo WhatsApp
      </PremiumButton>

      {sent && (
        <p className="text-sm text-muted-soft">
          Abrimos o WhatsApp com sua mensagem pronta — é só confirmar o envio por lá.
        </p>
      )}
    </form>
  );
}
