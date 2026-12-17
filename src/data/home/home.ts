import type { ApproachStep, Localized } from "@/src/data/types";

export type HomeCapability = {
  id: string;
  number: string;
  title: Localized<string>;
  description: Localized<string>;
  linkLabel: Localized<string>;
  href: "/services" | "/products" | "/projects";
};

export const homeCopy = {
  meta: {
    title: {
      es: "Estudio de ingeniería de software",
      en: "Software Engineering Studio",
    },
    description: {
      es: "EVELCUBE es un estudio de ingeniería de software que diseña, construye y evoluciona productos digitales y soluciones de software a medida.",
      en: "EVELCUBE is a software engineering studio that designs, builds, and evolves digital products and custom software solutions.",
    },
  },
  hero: {
    eyebrow: {
      es: "ESTUDIO DE INGENIERÍA DE SOFTWARE",
      en: "SOFTWARE ENGINEERING STUDIO",
    },
    title: {
      es: "Ingeniería que convierte ideas en productos.",
      en: "Engineering ideas into products.",
    },
    supporting: {
      es: "Diseñamos y construimos software que resuelve problemas reales.",
      en: "We design and build software that solves real problems.",
    },
    description: {
      es: "Desde aplicaciones a medida y sistemas empresariales hasta productos digitales e integraciones, convertimos ideas en software confiable.",
      en: "From custom applications and business systems to digital products and integrations, we turn ideas into reliable software.",
    },
    primaryCta: {
      es: "Ponte en contacto",
      en: "Get in touch",
    },
    secondaryCta: {
      es: "Estimar costos",
      en: "Estimate costs",
    },
  },
  capabilities: {
    title: {
      es: "Ingeniería de software para necesidades reales.",
      en: "Software engineering for real needs.",
    },
    description: {
      es: "Desde desarrollo a medida hasta productos independientes, convertimos requisitos complejos en software práctico.",
      en: "From custom development to independent products, we turn complex requirements into practical software.",
    },
  },
  work: {
    title: {
      es: "Construido con ingeniería.",
      en: "Built through engineering.",
    },
    description: {
      es: "Una selección de proyectos de software e implementaciones que reflejan nuestro enfoque para resolver problemas reales.",
      en: "A selection of software projects and implementations that reflect our approach to solving real problems.",
    },
    contributionLabel: {
      es: "Contribución",
      en: "Contribution",
    },
    implementationLabel: {
      es: "Implementación",
      en: "Implementation",
    },
    projectLink: {
      es: "Ver proyecto",
      en: "View project",
    },
    implementationLink: {
      es: "Ver implementación",
      en: "View implementation",
    },
    allLink: {
      es: "Ver todos los proyectos",
      en: "View all projects",
    },
  },
  products: {
    title: {
      es: "Software con propósito.",
      en: "Software with a purpose.",
    },
    description: {
      es: "Productos independientes construidos para atender necesidades reales, con espacio para crecer y evolucionar.",
      en: "Independent products built to address real needs, with room to grow and evolve.",
    },
    allLink: {
      es: "Explorar productos",
      en: "Explore products",
    },
  },
  principles: {
    title: {
      es: "El buen software empieza por entender.",
      en: "Good software starts with understanding.",
    },
    brandPhrase: "EVOLVE · QUALITY · BUILD UP",
  },
  finalCta: {
    title: {
      es: "¿Tienes una idea que vale la pena construir?",
      en: "Have an idea worth building?",
    },
    description: {
      es: "Hablemos de tu proyecto, entendamos tus necesidades y exploremos cómo convertir tu idea en software.",
      en: "Let's discuss your project, understand your needs, and explore how we can turn your idea into software.",
    },
    cta: {
      es: "Inicia una conversación",
      en: "Start a conversation",
    },
  },
} as const;

export const homeCapabilities: HomeCapability[] = [
  {
    id: "custom-software",
    number: "01",
    title: {
      es: "Desarrollo de software a medida",
      en: "Custom Software Development",
    },
    description: {
      es: "Aplicaciones y sistemas empresariales diseñados alrededor de flujos de trabajo y requisitos reales.",
      en: "Applications and business systems designed around real workflows and requirements.",
    },
    linkLabel: {
      es: "Ver soluciones",
      en: "Explore solutions",
    },
    href: "/services",
  },
  {
    id: "digital-products",
    number: "02",
    title: {
      es: "Productos digitales",
      en: "Digital Products",
    },
    description: {
      es: "Productos de software independientes diseñados para resolver problemas concretos y evolucionar con el tiempo.",
      en: "Independent software products designed to solve specific problems and evolve over time.",
    },
    linkLabel: {
      es: "Ver productos",
      en: "Explore products",
    },
    href: "/products",
  },
  {
    id: "software-engineering",
    number: "03",
    title: {
      es: "Ingeniería de software",
      en: "Software Engineering",
    },
    description: {
      es: "APIs, arquitectura, integraciones entre sistemas e implementaciones técnicas.",
      en: "APIs, architecture, system integrations, and technical implementations.",
    },
    linkLabel: {
      es: "Ver proyectos",
      en: "Explore projects",
    },
    href: "/projects",
  },
];

export const homePrinciples: ApproachStep[] = [
  {
    id: "understand",
    number: "01",
    title: { es: "Entender", en: "Understand" },
    description: {
      es: "Entender el problema antes de elegir la tecnología.",
      en: "Understand the problem before choosing the technology.",
    },
  },
  {
    id: "engineer",
    number: "02",
    title: { es: "Construir", en: "Engineer" },
    description: {
      es: "Construir con propósito, calidad y una arquitectura pensada.",
      en: "Build with purpose, quality, and thoughtful architecture.",
    },
  },
  {
    id: "evolve",
    number: "03",
    title: { es: "Evolucionar", en: "Evolve" },
    description: {
      es: "Mejorar y adaptar el software a medida que cambian las necesidades.",
      en: "Improve and adapt software as needs change.",
    },
  },
];

// Selección del home. Solo referencias a proyectos e implementaciones verificadas.
export const homeSelection = {
  projectSlugs: ["poliedro-billing", "digiturno"],
  implementationIds: ["wompi-integration"],
} as const;
