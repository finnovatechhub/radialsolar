import { Hero } from "@/components/sections/Hero";
import { AuthorityStrip } from "@/components/sections/AuthorityStrip";
import { EnergyCostProjection } from "@/components/sections/EnergyCostProjection";
import { SolarSavingsCalculator } from "@/components/forms/SolarSavingsCalculator";
import { SolutionsExperience } from "@/components/sections/SolutionsExperience";
import { Manifesto } from "@/components/sections/Manifesto";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { InvestmentComparison } from "@/components/sections/InvestmentComparison";
import { EngineeringDiagram } from "@/components/sections/EngineeringDiagram";
import { EquipmentSection } from "@/components/sections/EquipmentSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { CalculatorProvider } from "@/components/forms/CalculatorProvider";

export default function Home() {
  return (
    <CalculatorProvider>
      <Hero />
      <AuthorityStrip />
      <EnergyCostProjection />
      <SolarSavingsCalculator />
      <SolutionsExperience />
      <Manifesto />
      <ProcessTimeline />
      <ProjectsShowcase />
      <InvestmentComparison />
      <EngineeringDiagram />
      <EquipmentSection />
      <AboutSection />
      <GoogleReviews />
      <FAQSection />
      <FinalCTA />
    </CalculatorProvider>
  );
}
