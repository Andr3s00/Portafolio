import type { Solution } from "@/src/data/types";

export const solutions: Solution[] = [
  {
    id: "aplicaciones-web",
    number: "01",
    title: {
      es: "Aplicaciones web a medida",
      en: "Custom Web Applications",
    },
    description: {
      es: "Aplicaciones web diseñadas alrededor de los flujos de trabajo, requisitos y procesos de negocio reales de tu equipo.",
      en: "Web applications designed around your team's real workflows, requirements, and business processes.",
    },
    categories: ["aplicaciones-web"],
  },
  {
    id: "sistemas-empresariales",
    number: "02",
    title: {
      es: "Sistemas de gestión empresarial",
      en: "Business Management Systems",
    },
    description: {
      es: "Sistemas internos para gestionar operaciones, información, recursos y procesos del negocio con claridad y control.",
      en: "Internal systems to manage business operations, information, resources, and processes with clarity and control.",
    },
    categories: ["sistemas-empresariales"],
  },
  {
    id: "facturacion",
    number: "03",
    title: {
      es: "Sistemas de facturación electrónica",
      en: "Electronic Invoicing Systems",
    },
    description: {
      es: "Soluciones de facturación electrónica integradas con bases de datos, procesos contables y sistemas existentes del negocio.",
      en: "Electronic invoicing solutions integrated with business databases, accounting processes, and existing systems.",
    },
    categories: ["sistemas-empresariales"],
  },
  {
    id: "tiendas-online",
    number: "04",
    title: {
      es: "Desarrollo de comercio electrónico",
      en: "E-commerce Development",
    },
    description: {
      es: "Tiendas online y plataformas de comercio diseñadas para gestionar productos, pedidos, pagos y la operación diaria.",
      en: "Online stores and commerce platforms designed to manage products, orders, payments, and daily operations.",
    },
    categories: ["e-commerce"],
  },
  {
    id: "integraciones",
    number: "05",
    title: {
      es: "Integraciones de API y sistemas",
      en: "API & System Integrations",
    },
    description: {
      es: "Conectamos sistemas, servicios y plataformas existentes para que la información fluya de forma fiable sin trabajo manual innecesario.",
      en: "Connecting existing systems, services, and platforms so information flows reliably without unnecessary manual work.",
    },
    categories: ["integraciones"],
  },
  {
    id: "saas",
    number: "06",
    title: {
      es: "Desarrollo de SaaS",
      en: "SaaS Development",
    },
    description: {
      es: "Plataformas de software multiusuario diseñadas para evolucionar, escalar y atender a distintos clientes desde un producto unificado.",
      en: "Multi-user software platforms designed to evolve, scale, and serve different customers through a unified product.",
    },
    categories: ["saas"],
  },
];

export function getSolution(id: string): Solution | undefined {
  return solutions.find((solution) => solution.id === id);
}
