import { PremiumButton } from "@/components/ui/PremiumButton";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Container } from "@/components/ui/Container";
import { processSteps } from "@/data/process";
import type { Solution } from "@/data/solutions";
import { buildWhatsAppLink, whatsappMessageForSolution } from "@/lib/whatsapp";

export function SolutionPageContent({ solution }: { solution: Solution }) {
  return (
    <div className="pb-24 pt-36 md:pb-32 md:pt-44">
      <Container>
        <SectionLabel index={solution.code}>{solution.segment}</SectionLabel>
        <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl">
          {solution.headline}
        </h1>
        <p className="mt-6 max-w-xl text-muted md:text-lg">{solution.description}</p>

        <ul className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3">
          {solution.points.map((point) => (
            <li key={point} className="flex items-center gap-2 text-sm text-white/85">
              <span className="size-1 shrink-0 rounded-full bg-orange" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-4">
          <PremiumButton href="/simulador" size="lg">
            Simular economia
          </PremiumButton>
          <PremiumButton
            href={buildWhatsAppLink(whatsappMessageForSolution(solution.segment))}
            external
            variant="secondary"
            size="lg"
          >
            Falar com especialista
          </PremiumButton>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-24 md:grid-cols-4">
          {processSteps.slice(0, 4).map((step) => (
            <div key={step.code} className="rounded-2xl border border-line-strong bg-surface p-6">
              <span className="font-mono text-xs text-orange">{step.code}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-3xl border border-line-strong bg-surface p-10 text-center md:mt-24 md:p-16">
          <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
            Pronto para dar o próximo passo?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Fale com a Radial Solar e descubra o que um projeto {solution.segment.toLowerCase()}{" "}
            pode fazer pelo seu consumo.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PremiumButton
              href={buildWhatsAppLink(whatsappMessageForSolution(solution.segment))}
              external
              size="lg"
            >
              Falar no WhatsApp
            </PremiumButton>
          </div>
        </div>
      </Container>
    </div>
  );
}
