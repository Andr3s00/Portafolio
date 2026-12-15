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
    href: "/services",
  },
  {
    id: "commerce-retail",
    number: "02",
    title: "Commerce & Retail",
    description:
      "Soluciones digitales para gestionar ventas, comercios y operaciones comerciales.",
    tags: "E-commerce · POS · Marketplaces · Retail",
    href: "/services",
  },
  {
    id: "finance-billing",
    number: "03",
    title: "Finance & Billing",
    description:
      "Herramientas para administrar operaciones financieras, cobros y facturación.",
    tags: "Facturación · Pagos · Cuentas · Finanzas",
    href: "/services",
  },
  {
    id: "operations-logistics",
    number: "04",
    title: "Operations & Logistics",
    description:
      "Sistemas para controlar procesos operativos, recursos y flujos de trabajo.",
    tags: "Inventarios · Logística · Distribución · Turnos",
    href: "/services",
  },
  {
    id: "customer-experience",
    number: "05",
    title: "Customer & Experience",
    description:
      "Plataformas para mejorar la interacción, atención y experiencia de los usuarios.",
    tags: "Portales · Reservas · Atención al cliente · Autoservicio",
    href: "/services",
  },
  {
    id: "data-automation",
    number: "06",
    title: "Data & Automation",
    description:
      "Soluciones para automatizar procesos, conectar sistemas y aprovechar los datos.",
    tags: "BI · Analytics · Automatización · Integraciones",
    href: "/services",
  },
];

export const megaMenuLabels = {
  products: { es: "Productos", en: "Products" },
  explore: { es: "Explorar", en: "Explore" },
} satisfies Record<string, Localized<string>>;
