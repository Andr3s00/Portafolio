import type { Localized } from "@/src/data/types";

export type ContactInterestId =
  | "custom-software"
  | "product"
  | "project"
  | "consultation"
  | "general"
  | "other";

export type ContactInterestOption = {
  id: ContactInterestId;
  label: Localized<string>;
};

export const contactCopy = {
  meta: {
    title: {
      es: "Contacto",
      en: "Contact",
    },
    description: {
      es: "Cuéntanos qué te interesa y cómo podemos ayudarte. Ponte en contacto con EVELCUBE.",
      en: "Tell us what you're interested in and how we can help. Get in touch with EVELCUBE.",
    },
  },
  title: {
    es: "Iniciemos una conversación.",
    en: "Let's start a conversation.",
  },
  description: {
    es: "Cuéntanos qué te interesa y cómo podemos ayudarte. Te responderemos.",
    en: "Tell us what you're interested in and how we can help. We'll get back to you.",
  },
  aside: {
    estimatePrompt: {
      es: "¿Ya tienes un proyecto o requisitos definidos?",
      en: "Already have a project or defined requirements?",
    },
    estimateLink: {
      es: "Estimar costos",
      en: "Estimate costs",
    },
  },
  form: {
    optional: {
      es: "Opcional",
      en: "Optional",
    },
    name: {
      label: { es: "Nombre completo", en: "Full name" },
      placeholder: { es: "Tu nombre", en: "Your name" },
    },
    email: {
      label: { es: "Correo electrónico", en: "Email address" },
      placeholder: { es: "tu@ejemplo.com", en: "you@example.com" },
    },
    company: {
      label: { es: "Empresa", en: "Company" },
      placeholder: { es: "Nombre de tu empresa", en: "Company name" },
    },
    interests: {
      label: { es: "Áreas de interés", en: "Areas of interest" },
      hint: {
        es: "Selecciona todas las que apliquen.",
        en: "Select all that apply.",
      },
    },
    product: {
      label: { es: "Producto de interés", en: "Product of interest" },
      placeholder: { es: "Selecciona un producto", en: "Select a product" },
    },
    solution: {
      label: { es: "Categoría de solución", en: "Solution category" },
      placeholder: { es: "Selecciona una categoría", en: "Select a category" },
    },
    message: {
      label: { es: "Mensaje", en: "Message" },
      placeholder: {
        es: "Cuéntanos cómo podemos ayudarte.",
        en: "Tell us how we can help.",
      },
    },
    submit: {
      es: "Enviar mensaje",
      en: "Send message",
    },
    unavailable: {
      es: "El envío en línea aún no está disponible, así que tu mensaje no se ha enviado.",
      en: "Online submission isn't available yet, so your message has not been sent.",
    },
    errors: {
      required: {
        es: "Este campo es obligatorio.",
        en: "This field is required.",
      },
      email: {
        es: "Introduce un correo electrónico válido.",
        en: "Enter a valid email address.",
      },
      interests: {
        es: "Selecciona al menos un área de interés.",
        en: "Select at least one area of interest.",
      },
    },
  },
} as const;

export const contactInterests: ContactInterestOption[] = [
  {
    id: "custom-software",
    label: {
      es: "Soluciones de software a medida",
      en: "Custom software solutions",
    },
  },
  {
    id: "product",
    label: {
      es: "Productos de software",
      en: "Software products",
    },
  },
  {
    id: "project",
    label: {
      es: "Proyectos o implementaciones existentes",
      en: "Existing projects or implementations",
    },
  },
  {
    id: "consultation",
    label: {
      es: "Consulta técnica",
      en: "Technical consultation",
    },
  },
  {
    id: "general",
    label: {
      es: "Preguntas generales",
      en: "General questions",
    },
  },
  {
    id: "other",
    label: {
      es: "Otro",
      en: "Other",
    },
  },
];

const contactInterestAliases: Record<string, ContactInterestId> = {
  product: "product",
  products: "product",
  "software-products": "product",
  project: "project",
  projects: "project",
  implementation: "project",
  "existing-projects": "project",
  custom: "custom-software",
  "custom-software": "custom-software",
  software: "custom-software",
  solution: "custom-software",
  solutions: "custom-software",
  consultation: "consultation",
  technical: "consultation",
  general: "general",
  other: "other",
};

export function resolveContactInterest(
  value: string | undefined
): ContactInterestId | null {
  if (!value) {
    return null;
  }

  const normalized = value.trim().toLowerCase();
  const alias = contactInterestAliases[normalized];

  if (alias) {
    return alias;
  }

  const direct = contactInterests.find((option) => option.id === normalized);
  return direct ? direct.id : null;
}
