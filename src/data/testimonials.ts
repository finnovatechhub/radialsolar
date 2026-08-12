export interface Testimonial {
  author: string;
  city: string;
  quote: string;
  rating: number;
}

// Nenhum depoimento real cadastrado ainda. Adicionar aqui conforme forem
// coletados — a seção de prova social é desenhada para se ocultar
// graciosamente enquanto este array estiver vazio.
export const testimonials: Testimonial[] = [];
