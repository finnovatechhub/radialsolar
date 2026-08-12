import type { Metadata } from "next";
import { SolutionPageContent } from "@/components/solar/SolutionPageContent";
import { getSolutionBySlug } from "@/data/solutions";

const solution = getSolutionBySlug("empresarial")!;

export const metadata: Metadata = {
  title: "Energia Solar Empresarial",
  description: solution.description,
};

export default function EnergiaSolarEmpresarialPage() {
  return <SolutionPageContent solution={solution} />;
}
