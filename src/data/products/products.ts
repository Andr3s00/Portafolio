import type { Product } from "@/src/data/types";

// Productos independientes de EVELCUBE. El contenido se basa en la información
// real disponible de cada producto; no se inventan funcionalidades ni enlaces.
export const products: Product[] = [
  {
    slug: "digiturno",
    name: "Digiturno",
    type: {
      es: "Sistema de gestión de turnos",
      en: "Queue Management System",
    },
    description: {
      es: "Una plataforma para gestionar turnos, atención al cliente y operaciones de servicio.",
      en: "A platform for managing queues, customer service, and service operations.",
    },
    categories: ["operations-logistics", "customer-experience"],
    status: "in-development",
    problem: {
      es: "Las filas de atención sin control generan esperas y pérdida de tiempo para el usuario y para el personal.",
      en: "Uncontrolled service queues create waiting times for both customers and staff.",
    },
    features: {
      es: ["Gestión de turnos de atención", "Actualización de turnos en pantalla"],
      en: ["Service queue management", "Queue updates on screen"],
    },
    links: [
      {
        label: { es: "Ver ficha del proyecto", en: "View project details" },
        href: "/projects/digiturno",
      },
    ],
    projectSlug: "digiturno",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
