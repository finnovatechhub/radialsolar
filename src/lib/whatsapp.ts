import { company } from "@/data/company";
import { formatBRL } from "@/lib/utils";
import type { CustomerSegment } from "@/lib/calculator";

const segmentLabels: Record<CustomerSegment, string> = {
  residencial: "residencial",
  empresarial: "empresarial",
  rural: "rural",
};

export function buildWhatsAppLink(message: string): string {
  const digits = company.whatsapp?.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return digits ? `https://wa.me/${digits}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá, encontrei a Radial Solar pelo site e gostaria de falar com um especialista.";

export function whatsappMessageForBill(monthlyBill: number): string {
  return `Olá, encontrei a Radial Solar pelo site. Minha conta média é de aproximadamente ${formatBRL(
    monthlyBill
  )} e gostaria de receber uma análise.`;
}

export function whatsappMessageForSolution(solutionLabel: string): string {
  return `Olá, encontrei a Radial Solar pelo site. Tenho interesse na solução ${solutionLabel} e gostaria de falar com um especialista.`;
}

export function whatsappMessageForEstimate({
  monthlyBill,
  segment,
  city,
}: {
  monthlyBill: number;
  segment: CustomerSegment;
  city?: string;
}): string {
  const cityPart = city ? ` em ${city}` : "";
  return `Olá, encontrei a Radial Solar pelo site. Tenho um imóvel ${segmentLabels[segment]}${cityPart} com conta média de aproximadamente ${formatBRL(
    monthlyBill
  )} e gostaria de receber o estudo de economia.`;
}
