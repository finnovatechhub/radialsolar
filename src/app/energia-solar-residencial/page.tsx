import type { Metadata } from "next";
import { SolutionPageContent } from "@/components/solar/SolutionPageContent";
import { getSolutionBySlug } from "@/data/solutions";

const solution = getSolutionBySlug("residencial")!;

export const metadata: Metadata = {
  title: "Energia Solar Residencial",
  description: solution.description,
};

export default function EnergiaSolarResidencialPage() {
  return <SolutionPageContent solution={solution} />;
}
