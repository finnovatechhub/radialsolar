export const company = {
  name: "Radial Solar",
  shortName: "Radial",
  tagline: "Energia Renovável",
  city: "Maringá",
  state: "PR",
  region: "Maringá e região",

  // Campos operacionais — verificados em radialsolar.finnovatech.site.
  phone: "(44) 9104-3042" as string | null,
  // Formato internacional, apenas dígitos (mesmo número usado no link wa.me do site de referência).
  whatsapp: "554491043042" as string | null,
  email: "leonardo.nunes@radialsolar.com.br" as string | null,
  // Endereço de registro (CNPJ) — Cianorte, distinto da região de atuação
  // (Maringá e região). Mantido separado em `legalAddress` para schema.org,
  // já que misturar cidade legal com cidade de atuação quebraria o markup.
  address: "Rua Mangaratiba, 55 — Residencial Atlântico IV, Cianorte — PR, CEP 87202-314" as
    | string
    | null,
  legalAddress: {
    street: "Rua Mangaratiba, 55 — Residencial Atlântico IV",
    city: "Cianorte",
    state: "PR",
    postalCode: "87202-314",
  },
  cnpj: "29.413.157/0001-20" as string | null,

  social: {
    instagram: "https://www.instagram.com/radialsolar/" as string | null,
    googleMapsUrl: null as string | null,
    googleReviewsUrl: null as string | null,
  },
};

// Métricas públicas de autoridade. Preencher apenas com dados verificáveis —
// o layout foi desenhado para omitir graciosamente o que estiver vazio.
export const companyMetrics = {
  googleRating: null as number | null,
  reviewsCount: null as number | null,
  projectsCount: null as number | null,
  installedPowerKwp: null as number | null,
};

export const legalLinks = {
  privacyPolicyHref: "/politica-de-privacidade",
  termsHref: "/termos",
};
