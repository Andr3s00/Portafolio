import type { ProjectCategory, ProjectCategoryId } from "@/src/data/types";

export const projectCategories: ProjectCategory[] = [
  {
    id: "aplicaciones-web",
    label: { es: "Aplicaciones web", en: "Web applications" },
  },
  {
    id: "saas",
    label: { es: "SaaS y productos propios", en: "SaaS and own products" },
  },
  {
    id: "sistemas-empresariales",
    label: { es: "Sistemas empresariales", en: "Business systems" },
  },
  {
    id: "e-commerce",
    label: { es: "E-commerce", en: "E-commerce" },
  },
  {
    id: "integraciones",
    label: { es: "Integraciones y APIs", en: "Integrations and APIs" },
  },
];

export function getCategory(id: ProjectCategoryId): ProjectCategory {
  const category = projectCategories.find((item) => item.id === id);

  if (!category) {
    throw new Error(`Categoría de proyecto desconocida: ${id}`);
  }

  return category;
}
