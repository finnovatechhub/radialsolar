import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { Container } from "@/components/ui/Container";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { faqItems } from "@/data/faq";

export function FAQSection() {
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionLabel index="12">Perguntas frequentes</SectionLabel>
            <div className="mt-6">
              <AnimatedHeadline
                as="h2"
                lines={["AINDA TEM", "DÚVIDAS?"]}
                className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl"
              />
            </div>
          </div>
          <FAQAccordion items={faqItems} />
        </div>
      </Container>
    </section>
  );
}
