import type { ApproachStep } from "@/src/data/types";

export const approachSteps: ApproachStep[] = [
  {
    id: "understand",
    number: "01",
    title: { es: "Entender", en: "Understand" },
    description: {
      es: "Entender el negocio, sus procesos y el problema que hay que resolver.",
      en: "Understand the business, its processes, and the problem that needs to be solved.",
    },
  },
  {
    id: "engineer",
    number: "02",
    title: { es: "Construir", en: "Engineer" },
    description: {
      es: "Diseñar y construir una solución alrededor de requisitos reales, con la arquitectura y las tecnologías adecuadas.",
      en: "Design and build a solution around real requirements, with the right architecture and technologies.",
    },
  },
  {
    id: "evolve",
    number: "03",
    title: { es: "Evolucionar", en: "Evolve" },
    description: {
      es: "Refinar, integrar y mejorar el software a medida que el negocio crece.",
      en: "Refine, integrate, and improve the software as the business grows.",
    },
  },
];
