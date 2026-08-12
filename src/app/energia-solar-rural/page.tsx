import type { Metadata } from "next";
import { SolutionPageContent } from "@/components/solar/SolutionPageContent";
import { getSolutionBySlug } from "@/data/solutions";

const solution = getSolutionBySlug("rural")!;

export const metadata: Metadata = {
  title: "Energia Solar Rural",
  description: solution.description,
};

export default function EnergiaSolarRuralPage() {
  return <SolutionPageContent solution={solution} />;
}
