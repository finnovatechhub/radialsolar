export interface ProcessStep {
  code: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    code: "01",
    title: "Diagnóstico",
    description: "Entendemos o consumo atual, a estrutura do imóvel e o objetivo por trás da decisão.",
  },
  {
    code: "02",
    title: "Dimensionamento",
    description: "O sistema é calculado a partir do consumo real — não de um pacote pronto.",
  },
  {
    code: "03",
    title: "Projeto",
    description: "Projeto elétrico e estrutural detalhado, pronto para execução e homologação.",
  },
  {
    code: "04",
    title: "Homologação",
    description: "Documentação e trâmites junto à concessionária conduzidos pela Radial.",
  },
  {
    code: "05",
    title: "Instalação",
    description: "Execução em campo, com padrão técnico e segurança em cada etapa.",
  },
  {
    code: "06",
    title: "Geração",
    description: "O sistema entra em operação e passa a compensar o consumo.",
  },
  {
    code: "07",
    title: "Acompanhamento",
    description: "Monitoramento pós-instalação para acompanhar se a geração se mantém dentro do previsto.",
  },
];
