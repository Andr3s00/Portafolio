import type { Localized } from "@/src/data/types";

export type ProductCategory = {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string;
  href: string;
};

// Contenido definitivo del mega menú de Products: seis categorías de software,
// repartidas en tres columnas (dos por columna).
export const productCategories: ProductCategory[] = [
  {
    id: "business-management",
    number: "01",
    title: "Business Management",
    description:
      "Software para administrar, organizar y optimizar la gestión empresarial.",
    tags: "ERP · CRM · HRM · Gestión empresarial",
    href: "/products",
  },
  {
    id: "commerce-retail",
    number: "02",
    title: "Commerce & Retail",
    description:
      "Soluciones digitales para gestionar ventas, comercios y operaciones comerciales.",
    tags: "E-commerce · POS · Marketplaces · Retail",
    href: "/products",
  },
  {
    id: "finance-billing",
    number: "03",
    title: "Finance & Billing",
    description:
      "Herramientas para administrar operaciones financieras, cobros y facturación.",
    tags: "Facturación · Pagos · Cuentas · Finanzas",
    href: "/products",
  },
  {
    id: "operations-logistics",
    number: "04",
    title: "Operations & Logistics",
    description:
      "Sistemas para controlar procesos operativos, recursos y flujos de trabajo.",
    tags: "Inventarios · Logística · Distribución · Turnos",
    href: "/products",
  },
  {
    id: "customer-experience",
    number: "05",
    title: "Customer & Experience",
    description:
      "Plataformas para mejorar la interacción, atención y experiencia de los usuarios.",
    tags: "Portales · Reservas · Atención al cliente · Autoservicio",
    href: "/products",
  },
  {
    id: "data-automation",
    number: "06",
    title: "Data & Automation",
    description:
      "Soluciones para automatizar procesos, conectar sistemas y aprovechar los datos.",
    tags: "BI · Analytics · Automatización · Integraciones",
    href: "/products",
  },
];

export const megaMenuLabels = {
  products: { es: "Productos", en: "Products" },
  explore: { es: "Explorar", en: "Explore" },
  featuredProjects: { es: "Proyectos destacados", en: "Featured Projects" },
} satisfies Record<string, Localized<string>>;

export type MegaMenuCategory = {
  id: string;
  title: Localized<string>;
  description: Localized<string>;
  href: string;
};

// Clases de trabajo del mega menú de Projects. Se muestran junto a los
// proyectos destacados; por ahora todas enlazan al listado completo.
export const projectMenuCategories: MegaMenuCategory[] = [
  {
    id: "client-projects",
    title: { es: "Proyectos de clientes", en: "Client Projects" },
    description: {
      es: "Software y sistemas desarrollados para empresas o clientes.",
      en: "Software and systems developed for businesses or clients.",
    },
    href: "/projects",
  },
  {
    id: "open-source",
    title: { es: "Código abierto", en: "Open Source" },
    description: {
      es: "Proyectos de código abierto, librerías y herramientas para desarrolladores.",
      en: "Open-source projects, libraries, and developer tools.",
    },
    href: "/projects",
  },
  {
    id: "personal-projects",
    title: { es: "Proyectos personales", en: "Personal Projects" },
    description: {
      es: "Proyectos de software independientes e iniciativas desarrolladas por EVELCUBE.",
      en: "Independent software projects and initiatives developed by EVELCUBE.",
    },
    href: "/projects",
  },
  {
    id: "experiments-research",
    title: { es: "Experimentos e investigación", en: "Experiments & Research" },
    description: {
      es: "Exploraciones técnicas, prototipos, pruebas de concepto e investigación.",
      en: "Technical explorations, prototypes, proof of concepts, and research.",
    },
    href: "/projects",
  },
];

export const megaMenuHeadings = {
  projects: {
    title: { es: "Proyectos", en: "Projects" },
    description: {
      es: "Trabajo de ingeniería, implementaciones reales y contribuciones de código abierto.",
      en: "Engineering work, real implementations and open-source contributions.",
    },
  },
  solutions: {
    title: { es: "Soluciones", en: "Solutions" },
    description: {
      es: "Ingeniería de software aplicada a necesidades reales de negocio.",
      en: "Software engineering applied to real business needs.",
    },
  },
} satisfies Record<string, { title: Localized<string>; description: Localized<string> }>;
