export interface ProjectCase {
  slug: string;
  name: string;
  city: string;
  category: "Residencial" | "Empresarial" | "Rural";
  /** Placeholder: nenhum projeto real cadastrado ainda. Ver `placeholder`. */
  placeholder: boolean;
  powerKwp: number | null;
  moduleCount: number | null;
  estimatedSavingsLabel: string | null;
  summary: string;
  challenge: string;
  engineering: string;
  installation: string;
  result: string;
  gallery: number;
}

// Nenhum case real foi fornecido ainda. As três entradas abaixo existem para
// validar a experiência de portfólio (grid, hover, página de detalhe) com
// dados claramente genéricos — substituir por projetos reais da Radial
// assim que houver material (texto + imagens) disponível.
export const projects: ProjectCase[] = [
  {
    slug: "residencia-maringa",
    name: "Residência unifamiliar",
    city: "Maringá — PR",
    category: "Residencial",
    placeholder: true,
    powerKwp: null,
    moduleCount: null,
    estimatedSavingsLabel: null,
    summary: "Sistema conectado à rede dimensionado para o consumo doméstico do imóvel.",
    challenge:
      "Reduzir uma conta de energia que crescia ano após ano, sem alterar a rotina da família.",
    engineering:
      "Estudo de consumo e definição da estrutura de fixação compatível com o telhado existente.",
    installation:
      "Instalação executada com o padrão técnico e de segurança do projeto aprovado.",
    result:
      "Sistema em operação, com geração compensando parte relevante do consumo mensal do imóvel.",
    gallery: 0,
  },
  {
    slug: "operacao-comercial-regiao",
    name: "Operação comercial",
    city: "Região de Maringá — PR",
    category: "Empresarial",
    placeholder: true,
    powerKwp: null,
    moduleCount: null,
    estimatedSavingsLabel: null,
    summary: "Sistema dimensionado para reduzir o custo de energia de uma operação comercial.",
    challenge:
      "Energia como um dos custos fixos mais relevantes da operação, sem previsibilidade de reajuste.",
    engineering:
      "Projeto elétrico compatível com a carga instalada e a curva de consumo do negócio.",
    installation: "Execução planejada para não interromper a rotina operacional do local.",
    result: "Custo de energia mais previsível, com parte da geração produzida no próprio local.",
    gallery: 0,
  },
  {
    slug: "propriedade-rural-regiao",
    name: "Propriedade rural",
    city: "Região de Maringá — PR",
    category: "Rural",
    placeholder: true,
    powerKwp: null,
    moduleCount: null,
    estimatedSavingsLabel: null,
    summary: "Sistema voltado a uma operação rural com dependência contínua de energia.",
    challenge: "Bombas, refrigeração e equipamentos que não podem depender de instabilidade.",
    engineering: "Dimensionamento considerando picos de demanda da operação rural.",
    installation: "Instalação adaptada à infraestrutura existente na propriedade.",
    result: "Operação com parte da energia produzida na própria propriedade.",
    gallery: 0,
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
