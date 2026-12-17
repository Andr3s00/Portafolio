import type { Localized } from "@/src/data/types";

export type EstimateStepId = "overview" | "requirements" | "budget" | "contact";

export type EstimateProjectType =
  | "web-app"
  | "business-system"
  | "ecommerce"
  | "api-integration"
  | "saas"
  | "other";

export type EstimateProjectStage =
  | "idea"
  | "requirements"
  | "design"
  | "existing";

export type EstimateRequirementId =
  | "auth"
  | "admin"
  | "payments"
  | "analytics"
  | "integrations"
  | "notifications"
  | "custom";

export type EstimateBudget =
  | "under-1000"
  | "1000-3000"
  | "3000-5000"
  | "5000-10000"
  | "10000-plus"
  | "not-sure";

export type EstimateTimeline =
  | "asap"
  | "1-3-months"
  | "3-6-months"
  | "flexible";

export type EstimateOption<T extends string> = {
  id: T;
  label: Localized<string>;
};

export type EstimateStep = {
  id: EstimateStepId;
  number: string;
  label: Localized<string>;
  title: Localized<string>;
};

export const estimateCopy = {
  meta: {
    title: {
      es: "Estimar costos",
      en: "Estimate costs",
    },
    description: {
      es: "Cuéntanos tu idea, tus requisitos y lo que quieres lograr para preparar un estimado inicial de tu proyecto de software a medida.",
      en: "Tell us about your idea, your requirements, and what you want to achieve to prepare an initial estimate for your custom software project.",
    },
  },
  title: {
    es: "Estimemos tu proyecto.",
    en: "Let's estimate your project.",
  },
  description: {
    es: "Cuéntanos tu idea, tus requisitos y lo que quieres lograr. Esto nos ayudará a entender el proyecto y preparar un estimado inicial.",
    en: "Tell us about your idea, your requirements, and what you want to achieve. This will help us understand the project and prepare an initial estimate.",
  },
  aside: {
    contactPrompt: {
      es: "¿Solo tienes preguntas generales?",
      en: "Just have general questions?",
    },
    contactLink: {
      es: "Ponte en contacto",
      en: "Get in touch",
    },
  },
  form: {
    optional: {
      es: "Opcional",
      en: "Optional",
    },
    stepProgress: {
      es: "Paso {current} de {total}",
      en: "Step {current} of {total}",
    },
    stepsNavLabel: {
      es: "Pasos del estimado del proyecto",
      en: "Project estimate steps",
    },
    overview: {
      projectType: {
        label: { es: "¿Qué quieres construir?", en: "What are you looking to build?" },
        error: {
          es: "Selecciona una opción para continuar.",
          en: "Select an option to continue.",
        },
      },
      stage: {
        label: { es: "¿En qué etapa está tu proyecto?", en: "What stage is your project in?" },
        error: {
          es: "Selecciona la etapa de tu proyecto.",
          en: "Select your project stage.",
        },
      },
      description: {
        label: { es: "Descripción breve del proyecto", en: "Brief project description" },
        placeholder: {
          es: "Cuéntanos qué debe hacer el software y qué problema resuelve.",
          en: "Tell us what the software should do and the problem it solves.",
        },
        error: {
          es: "Escribe una descripción breve del proyecto.",
          en: "Write a brief description of the project.",
        },
      },
    },
    requirements: {
      label: {
        es: "¿Qué capacidades necesita el proyecto?",
        en: "Which capabilities does the project need?",
      },
      hint: {
        es: "Selecciona todas las que apliquen. Las opciones se ajustan al tipo de proyecto.",
        en: "Select all that apply. Options are tailored to the project type.",
      },
      error: {
        es: "Selecciona al menos una capacidad.",
        en: "Select at least one capability.",
      },
      customLabel: {
        es: "Otros requisitos",
        en: "Other requirements",
      },
      customPlaceholder: {
        es: "Describe requisitos específicos, restricciones o integraciones que tengas en mente.",
        en: "Describe specific requirements, constraints, or integrations you have in mind.",
      },
      customError: {
        es: "Describe los requisitos adicionales.",
        en: "Describe the additional requirements.",
      },
    },
    budget: {
      label: {
        es: "Rango de presupuesto indicativo (USD)",
        en: "Indicative budget range (USD)",
      },
      disclaimer: {
        es: "Estos rangos son indicativos y nos ayudan a entender el proyecto. No constituyen un precio automático.",
        en: "These ranges are indicative and help us understand the project. They are not automatic pricing.",
      },
      error: {
        es: "Selecciona un rango de presupuesto.",
        en: "Select a budget range.",
      },
    },
    timeline: {
      label: {
        es: "¿Cuándo te gustaría empezar?",
        en: "When would you like to start?",
      },
      error: {
        es: "Selecciona un plazo.",
        en: "Select a timeline.",
      },
    },
    contact: {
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
      comments: {
        label: { es: "Comentarios adicionales", en: "Additional comments" },
        placeholder: {
          es: "¿Algo más que debamos saber?",
          en: "Anything else we should know?",
        },
      },
      consent: {
        es: "Doy mi consentimiento para que EVELCUBE trate mis datos con el fin de responder a esta solicitud.",
        en: "I consent to EVELCUBE processing my details to respond to this request.",
      },
      consentError: {
        es: "Debes aceptar el tratamiento de datos para continuar.",
        en: "You must accept the data processing consent to continue.",
      },
    },
    buttons: {
      back: { es: "Atrás", en: "Back" },
      next: { es: "Continuar", en: "Continue" },
      submit: { es: "Enviar solicitud de estimación", en: "Send estimate request" },
    },
    unavailable: {
      es: "El envío en línea aún no está disponible, así que tu solicitud de estimación no se ha enviado.",
      en: "Online submission isn't available yet, so your estimate request has not been sent.",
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
    },
  },
} as const;

export const estimateSteps: EstimateStep[] = [
  {
    id: "overview",
    number: "01",
    label: { es: "Resumen del proyecto", en: "Project overview" },
    title: { es: "Resumen del proyecto", en: "Project overview" },
  },
  {
    id: "requirements",
    number: "02",
    label: { es: "Requisitos", en: "Requirements" },
    title: { es: "Requisitos del proyecto", en: "Project requirements" },
  },
  {
    id: "budget",
    number: "03",
    label: { es: "Presupuesto y plazo", en: "Budget & timeline" },
    title: { es: "Presupuesto y plazo", en: "Budget & timeline" },
  },
  {
    id: "contact",
    number: "04",
    label: { es: "Datos de contacto", en: "Contact details" },
    title: { es: "Datos de contacto", en: "Contact details" },
  },
];

export const estimateProjectTypes: EstimateOption<EstimateProjectType>[] = [
  {
    id: "web-app",
    label: {
      es: "Aplicación web o plataforma",
      en: "Web application or platform",
    },
  },
  {
    id: "business-system",
    label: {
      es: "Sistema de gestión empresarial",
      en: "Business management system",
    },
  },
  {
    id: "ecommerce",
    label: {
      es: "Tienda online o comercio electrónico",
      en: "Online store or e-commerce",
    },
  },
  {
    id: "api-integration",
    label: {
      es: "API o integración de sistemas",
      en: "API or system integration",
    },
  },
  {
    id: "saas",
    label: {
      es: "Producto SaaS",
      en: "SaaS product",
    },
  },
  {
    id: "other",
    label: {
      es: "Algo más / No estoy seguro",
      en: "Something else / Not sure",
    },
  },
];

export const estimateProjectStages: EstimateOption<EstimateProjectStage>[] = [
  {
    id: "idea",
    label: {
      es: "Solo una idea",
      en: "Just an idea",
    },
  },
  {
    id: "requirements",
    label: {
      es: "Requisitos ya definidos",
      en: "Requirements already defined",
    },
  },
  {
    id: "design",
    label: {
      es: "Diseño o prototipo disponible",
      en: "Design or prototype available",
    },
  },
  {
    id: "existing",
    label: {
      es: "Sistema existente que necesita mejorar",
      en: "Existing system that needs improvement",
    },
  },
];

export const estimateRequirementOptions: EstimateOption<EstimateRequirementId>[] = [
  {
    id: "auth",
    label: {
      es: "Cuentas de usuario y autenticación",
      en: "User accounts and authentication",
    },
  },
  {
    id: "admin",
    label: {
      es: "Panel de administración",
      en: "Admin dashboard",
    },
  },
  {
    id: "payments",
    label: {
      es: "Pagos y facturación",
      en: "Payments and billing",
    },
  },
  {
    id: "analytics",
    label: {
      es: "Reportes y analítica",
      en: "Reports and analytics",
    },
  },
  {
    id: "integrations",
    label: {
      es: "Integraciones con terceros",
      en: "Third-party integrations",
    },
  },
  {
    id: "notifications",
    label: {
      es: "Notificaciones",
      en: "Notifications",
    },
  },
  {
    id: "custom",
    label: {
      es: "Otro",
      en: "Other",
    },
  },
];

// Preguntas condicionales de requisitos según el tipo de proyecto.
export const estimateRequirementsByType: Record<
  EstimateProjectType,
  EstimateRequirementId[]
> = {
  "web-app": ["auth", "admin", "analytics", "integrations", "notifications", "custom"],
  "business-system": [
    "auth",
    "admin",
    "payments",
    "analytics",
    "integrations",
    "notifications",
    "custom",
  ],
  ecommerce: [
    "auth",
    "admin",
    "payments",
    "analytics",
    "integrations",
    "notifications",
    "custom",
  ],
  "api-integration": ["integrations", "notifications", "custom"],
  saas: [
    "auth",
    "admin",
    "payments",
    "analytics",
    "integrations",
    "notifications",
    "custom",
  ],
  other: ["auth", "admin", "integrations", "notifications", "custom"],
};

export const estimateBudgets: EstimateOption<EstimateBudget>[] = [
  {
    id: "under-1000",
    label: {
      es: "Menos de $1,000 USD",
      en: "Under $1,000 USD",
    },
  },
  {
    id: "1000-3000",
    label: {
      es: "$1,000–$3,000 USD",
      en: "$1,000–$3,000 USD",
    },
  },
  {
    id: "3000-5000",
    label: {
      es: "$3,000–$5,000 USD",
      en: "$3,000–$5,000 USD",
    },
  },
  {
    id: "5000-10000",
    label: {
      es: "$5,000–$10,000 USD",
      en: "$5,000–$10,000 USD",
    },
  },
  {
    id: "10000-plus",
    label: {
      es: "$10,000+ USD",
      en: "$10,000+ USD",
    },
  },
  {
    id: "not-sure",
    label: {
      es: "Aún no estoy seguro",
      en: "Not sure yet",
    },
  },
];

export const estimateTimelines: EstimateOption<EstimateTimeline>[] = [
  {
    id: "asap",
    label: {
      es: "Lo antes posible",
      en: "As soon as possible",
    },
  },
  {
    id: "1-3-months",
    label: {
      es: "Dentro de 1–3 meses",
      en: "Within 1–3 months",
    },
  },
  {
    id: "3-6-months",
    label: {
      es: "Dentro de 3–6 meses",
      en: "Within 3–6 months",
    },
  },
  {
    id: "flexible",
    label: {
      es: "Flexible / Sin definir",
      en: "Flexible / Not defined",
    },
  },
];

const projectTypeAliases: Record<string, EstimateProjectType> = {
  solution: "web-app",
  solutions: "web-app",
  app: "web-app",
  "web-app": "web-app",
  "web-application": "web-app",
  platform: "web-app",
  web: "web-app",
  system: "business-system",
  "business-system": "business-system",
  erp: "business-system",
  crm: "business-system",
  ecommerce: "ecommerce",
  "e-commerce": "ecommerce",
  store: "ecommerce",
  "online-store": "ecommerce",
  api: "api-integration",
  integration: "api-integration",
  integrations: "api-integration",
  "api-integration": "api-integration",
  saas: "saas",
  other: "other",
  unsure: "other",
};

export function resolveEstimateProjectType(
  value: string | undefined
): EstimateProjectType | null {
  if (!value) {
    return null;
  }

  const normalized = value.trim().toLowerCase();
  const alias = projectTypeAliases[normalized];

  if (alias) {
    return alias;
  }

  const direct = estimateProjectTypes.find((option) => option.id === normalized);
  return direct ? direct.id : null;
}
