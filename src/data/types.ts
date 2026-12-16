import type { Localized } from "@/lib/localize";

export type { Localized };

export type ProjectCategoryId =
  | "aplicaciones-web"
  | "saas"
  | "sistemas-empresariales"
  | "e-commerce"
  | "integraciones";

export type ProjectStatus = "produccion" | "desarrollo" | "demo" | "por-confirmar";

export type ProjectTone = "ink" | "stone" | "sand" | "neutral";

export type ProjectCategory = {
  id: ProjectCategoryId;
  label: Localized<string>;
};

export type ProjectGroupId =
  | "client-projects"
  | "open-source"
  | "personal-projects"
  | "experiments-research";

export type ProjectLink = {
  kind: "visit" | "demo";
  label: Localized<string>;
  href: string;
};

export type ProjectImage = {
  src: string;
  alt: Localized<string>;
};

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategoryId;
  status: ProjectStatus;
  tone: ProjectTone;
  featured: boolean;
  /** Contenido de detalle pendiente de validar con datos reales. */
  provisional: boolean;
  summary: Localized<string>;
  problem: Localized<string>;
  solution: Localized<string>;
  features: Localized<string[]>;
  architecture: Localized<string[]>;
  technologies: string[];
  links: ProjectLink[];
  type?: Localized<string>;
  group?: ProjectGroupId;
  contribution?: Localized<string>;
  /** Captura o imagen real del proyecto; si no existe se usa la vista abstracta. */
  image?: ProjectImage;
  /** Espacio reservado sin proyecto real; se excluye de las secciones públicas. */
  placeholder?: boolean;
};

export type Solution = {
  id: string;
  number: string;
  title: Localized<string>;
  description: Localized<string>;
  categories: ProjectCategoryId[];
};

export type ApproachStep = {
  id: string;
  number: string;
  title: Localized<string>;
  description: Localized<string>;
};

export type SolutionImplementation = {
  id: string;
  name: string;
  description: Localized<string>;
  /** Ids de soluciones relacionadas. */
  capabilities: string[];
  /** Ficha de proyecto existente, cuando está disponible. */
  projectSlug?: string;
};

export type ProductCategoryId =
  | "business-management"
  | "commerce-retail"
  | "finance-billing"
  | "operations-logistics"
  | "customer-experience"
  | "data-automation";

export type ProductStatus = "available" | "in-development" | "coming-soon";

export type ProductLink = {
  label: Localized<string>;
  href: string;
  external?: boolean;
};

export type ProductImage = {
  src: string;
  alt: Localized<string>;
};

export type Product = {
  slug: string;
  name: string;
  type: Localized<string>;
  description: Localized<string>;
  categories: ProductCategoryId[];
  status: ProductStatus;
  problem: Localized<string>;
  features?: Localized<string[]>;
  links?: ProductLink[];
  image?: ProductImage;
  /** Proyecto existente usado como vista previa abstracta mientras no haya capturas. */
  projectSlug?: string;
};

export type ContactLink = {
  label: string;
  href: string | null;
};

export type Profile = {
  name: string;
  role: Localized<string>;
  bio: Localized<string[]>;
  email: string;
  links: ContactLink[];
};
