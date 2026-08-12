export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Energia solar ainda vale a pena?",
    answer:
      "Para a maioria dos perfis de consumo, sim — a energia solar reduz uma despesa recorrente e previsível ao longo de décadas. O quanto vale a pena no seu caso depende do seu consumo, da sua tarifa e das características do seu imóvel, por isso cada avaliação parte de um diagnóstico real.",
  },
  {
    question: "Quanto posso economizar?",
    answer:
      "Varia com o seu padrão de consumo, a tarifa vigente e o dimensionamento do sistema. O simulador neste site oferece uma estimativa inicial; o valor definitivo é calculado após a análise técnica da sua conta e do seu imóvel.",
  },
  {
    question: "Como saber qual tamanho de sistema eu preciso?",
    answer:
      "O dimensionamento parte do seu histórico de consumo (kWh), não de uma tabela genérica. É por isso que o processo começa sempre com um diagnóstico antes de qualquer proposta.",
  },
  {
    question: "Energia solar funciona em dias nublados?",
    answer:
      "Sim, o sistema continua gerando em dias nublados, com produção reduzida em relação a um dia de céu claro. O dimensionamento considera a média de irradiação da região ao longo do ano, não apenas os dias de sol pleno.",
  },
  {
    question: "O que acontece à noite?",
    answer:
      "Sem geração própria à noite, o imóvel consome da rede normalmente. Em sistemas conectados à rede (on-grid), o crédito de energia gerado durante o dia compensa esse consumo noturno na fatura.",
  },
  {
    question: "Como funciona a homologação?",
    answer:
      "É o processo de aprovação do sistema junto à concessionária de energia, necessário para conectar a geração própria à rede. A Radial conduz a documentação e os trâmites dessa etapa como parte do projeto.",
  },
  {
    question: "É possível financiar?",
    answer:
      "Existem linhas de crédito e financiamento voltadas especificamente para energia solar no mercado. As condições variam por instituição e por perfil — esse é um dos pontos tratados na conversa com um especialista.",
  },
  {
    question: "Quanto tempo leva uma instalação?",
    answer:
      "O prazo depende do porte do sistema, da complexidade do telhado ou estrutura e do tempo de homologação junto à concessionária, que foge ao controle direto da instalação em si. Esse cronograma é apresentado durante o projeto.",
  },
  {
    question: "Preciso fazer manutenção?",
    answer:
      "Sistemas fotovoltaicos têm poucas partes móveis e exigem manutenção mínima — principalmente limpeza periódica dos módulos e inspeção visual. Recomenda-se acompanhamento da geração para identificar qualquer desvio cedo.",
  },
  {
    question: "O sistema aumenta o valor do imóvel?",
    answer:
      "Estudos de mercado imobiliário indicam tendência de valorização em imóveis com geração própria de energia, já que reduzem um custo fixo relevante. Não tratamos isso como garantia — é uma tendência de mercado, não uma promessa.",
  },
];
