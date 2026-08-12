export interface Solution {
  slug: "residencial" | "empresarial" | "rural";
  code: string;
  segment: string;
  headline: string;
  description: string;
  points: string[];
  href: string;
}

export const solutions: Solution[] = [
  {
    slug: "residencial",
    code: "01",
    segment: "Residencial",
    headline: "Sua casa produzindo a energia que consome.",
    description:
      "Um sistema dimensionado para o seu padrão de consumo real — pensado para reduzir a conta todo mês, não só no primeiro.",
    points: ["Economia mensal", "Previsibilidade", "Valorização do imóvel", "Conforto energético"],
    href: "/energia-solar-residencial",
  },
  {
    slug: "empresarial",
    code: "02",
    segment: "Empresarial",
    headline: "Energia deixa de ser apenas custo operacional.",
    description:
      "Empresas que geram parte da própria energia ganham previsibilidade de custo — e um argumento a mais de competitividade.",
    points: ["Redução de despesas", "Previsibilidade orçamentária", "Competitividade", "Planejamento de longo prazo"],
    href: "/energia-solar-empresarial",
  },
  {
    slug: "rural",
    code: "03",
    segment: "Rural",
    headline: "Energia para uma operação que não pode parar.",
    description:
      "Produção, bombas, refrigeração e irrigação dependem de energia estável. Gerar a própria reduz essa dependência.",
    points: ["Produção contínua", "Bombas e irrigação", "Refrigeração", "Infraestrutura rural"],
    href: "/energia-solar-rural",
  },
];

export function getSolutionBySlug(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}
