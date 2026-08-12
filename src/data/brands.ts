export interface Brand {
  name: string;
  logoSrc: string;
}

// Nenhuma marca parceira cadastrada ainda — adicionar aqui conforme forem
// definidos os equipamentos utilizados pela Radial Solar. Logos devem ficar
// em /public/brands e ser referenciados pelo caminho público (ex.: "/brands/marca.svg").
export const brands: Brand[] = [];
