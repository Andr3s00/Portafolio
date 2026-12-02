import type { Solution } from "@/src/data/types";

export const solutions: Solution[] = [
  {
    id: "aplicaciones-web",
    title: { es: "Aplicaciones web a medida", en: "Custom web applications" },
    description: {
      es: "Sistemas web diseñados alrededor del flujo real de trabajo de tu equipo, no de una plantilla.",
      en: "Web systems designed around your team's real workflow, not a template.",
    },
    categories: ["aplicaciones-web"],
  },
  {
    id: "sistemas-empresariales",
    title: { es: "Sistemas de gestión empresarial", en: "Business management systems" },
    description: {
      es: "Herramientas internas para gestionar procesos, información y personas con reglas claras y trazabilidad.",
      en: "Internal tools to manage processes, information and people with clear rules and traceability.",
    },
    categories: ["sistemas-empresariales"],
  },
  {
    id: "facturacion",
    title: { es: "Sistemas de facturación electrónica", en: "Electronic invoicing systems" },
    description: {
      es: "Emisión y gestión de facturas integradas con la base de datos y los procesos de tu negocio.",
      en: "Invoice issuing and management integrated with your business database and processes.",
    },
    categories: ["sistemas-empresariales"],
  },
  {
    id: "tiendas-online",
    title: { es: "Tiendas online", en: "Online stores" },
    description: {
      es: "Comercio electrónico con catálogo, pedidos y pagos pensados para la operación diaria.",
      en: "E-commerce with catalogue, orders and payments designed for daily operations.",
    },
    categories: ["e-commerce"],
  },
  {
    id: "integraciones",
    title: { es: "Integraciones de servicios y APIs", en: "Service and API integrations" },
    description: {
      es: "Conexión entre sistemas existentes para que la información fluya sin copiarla a mano.",
      en: "Connecting existing systems so information flows without manual copying.",
    },
    categories: ["integraciones"],
  },
  {
    id: "saas",
    title: { es: "Plataformas SaaS", en: "SaaS platforms" },
    description: {
      es: "Productos multiusuario con autenticación, facturación de suscripciones y un panel de administración.",
      en: "Multi-user products with authentication, subscription billing and an admin panel.",
    },
    categories: ["saas"],
  },
];

export function getSolution(id: string): Solution | undefined {
  return solutions.find((solution) => solution.id === id);
}
