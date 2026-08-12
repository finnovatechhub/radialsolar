import { Star, Quote } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { Container } from "@/components/ui/Container";
import { companyMetrics, company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function GoogleReviews() {
  return (
    <section className="relative bg-ink-soft py-24 md:py-32">
      <Container>
        <SectionLabel index="11">Avaliações</SectionLabel>
        <div className="mt-6 max-w-2xl">
          <AnimatedHeadline
            as="h2"
            lines={["QUEM JÁ GERA", "ENERGIA COM A RADIAL."]}
            className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl"
          />
        </div>

        {companyMetrics.googleRating && (
          <ScrollReveal delay={0.15} className="mt-8 flex items-center gap-3">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "size-4",
                    i < Math.round(companyMetrics.googleRating!)
                      ? "fill-orange text-orange"
                      : "text-line-strong"
                  )}
                />
              ))}
            </div>
            <span className="font-display text-lg font-bold text-white">
              {companyMetrics.googleRating.toFixed(1)}
            </span>
            {companyMetrics.reviewsCount && (
              <span className="text-sm text-muted">({companyMetrics.reviewsCount} avaliações)</span>
            )}
          </ScrollReveal>
        )}

        {testimonials.length > 0 ? (
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.author} className="rounded-2xl border border-line-strong bg-surface p-6">
                <Quote className="size-5 text-orange" strokeWidth={1.75} />
                <p className="mt-4 text-sm text-white/90">{t.quote}</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.1em] text-muted">
                  {t.author} — {t.city}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <ScrollReveal
            delay={0.2}
            className="mt-16 rounded-2xl border border-dashed border-line-strong px-8 py-12 text-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Depoimentos reais em breve
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-soft">
              Estamos reunindo as avaliações dos nossos clientes. Enquanto isso, confira nosso
              perfil no Google.
            </p>
            {company.social.googleReviewsUrl && (
              <div className="mt-6 flex justify-center">
                <PremiumButton href={company.social.googleReviewsUrl} external variant="secondary">
                  Ver no Google
                </PremiumButton>
              </div>
            )}
          </ScrollReveal>
        )}
      </Container>
    </section>
  );
}
