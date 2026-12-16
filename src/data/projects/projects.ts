import type { Project } from "@/src/data/types";

// Los proyectos marcados con `provisional: true` tienen contenido de demostración
// o texto inferido. Sustituir por datos reales antes de publicar.
// Los marcados con `placeholder: true` son espacios reservados sin proyecto real.
export const projects: Project[] = [
  {
    slug: "poliedro-billing",
    name: "Poliedro Billing",
    category: "sistemas-empresariales",
    status: "por-confirmar",
    tone: "ink",
    featured: true,
    provisional: true,
    type: {
      es: "API de facturación y cobros",
      en: "Billing & Invoicing API",
    },
    group: "client-projects",
    summary: {
      es: "Una API desarrollada con .NET para gestionar operaciones de facturación e integrar sistemas empresariales.",
      en: "An API developed with .NET for managing billing operations and integrating business systems.",
    },
    contribution: {
      es: "Desarrollo del backend en .NET con C#, la gestión de facturación electrónica y la integración con la base de datos del negocio.",
      en: "Backend development in .NET with C#, electronic invoicing management, and integration with the business database.",
    },
    problem: {
      es: "La facturación electrónica exige procesos precisos que deben integrarse con el resto de la operación del negocio.",
      en: "Electronic invoicing requires precise processes that must integrate with the rest of the business operation.",
    },
    solution: {
      es: "Un sistema que centraliza la emisión y la gestión de facturas electrónicas, conectado a la base de datos del negocio.",
      en: "A system that centralizes the issuing and management of electronic invoices, connected to the business database.",
    },
    features: {
      es: [
        "Gestión de facturación electrónica",
        "Integración con el sistema de información",
      ],
      en: [
        "Electronic invoicing management",
        "Integration with the information system",
      ],
    },
    architecture: {
      es: ["Backend en .NET con C#", "Persistencia en MySQL"],
      en: [".NET backend with C#", "Persistence in MySQL"],
    },
    technologies: [".NET", "C#", "MySQL"],
    links: [],
  },
  {
    slug: "digiturno",
    name: "Digiturno",
    category: "aplicaciones-web",
    status: "por-confirmar",
    tone: "stone",
    featured: true,
    provisional: true,
    type: {
      es: "Sistema de gestión de turnos",
      en: "Queue Management System",
    },
    group: "client-projects",
    summary: {
      es: "Un sistema para gestionar turnos, atención al cliente y operaciones de servicio.",
      en: "A system for managing queues, customer service, and service operations.",
    },
    contribution: {
      es: "Desarrollo de la aplicación web con Laravel y Livewire, la gestión de turnos y la persistencia en MySQL.",
      en: "Web application development with Laravel and Livewire, queue management, and MySQL persistence.",
    },
    problem: {
      es: "Las filas de atención sin control generan esperas y pérdida de tiempo para el usuario y para el personal.",
      en: "Uncontrolled service queues create waiting times for both customers and staff.",
    },
    solution: {
      es: "Una aplicación web que organiza los turnos de atención y los mantiene actualizados en tiempo real.",
      en: "A web application that organizes service queues and keeps them updated in real time.",
    },
    features: {
      es: ["Gestión de turnos de atención", "Actualización de turnos en pantalla"],
      en: ["Service queue management", "Queue updates on screen"],
    },
    architecture: {
      es: ["Aplicación web con Laravel y Livewire", "Persistencia en MySQL"],
      en: ["Web application with Laravel and Livewire", "Persistence in MySQL"],
    },
    technologies: ["Laravel", "Livewire", "MySQL"],
    links: [],
  },
  {
    slug: "plataforma-saas-pendiente",
    name: "Plataforma SaaS",
    category: "saas",
    status: "por-confirmar",
    tone: "neutral",
    featured: false,
    provisional: true,
    placeholder: true,
    summary: {
      es: "Descripción pendiente. Espacio reservado para un producto propio.",
      en: "Description pending. Space reserved for an own product.",
    },
    problem: {
      es: "Pendiente de definir.",
      en: "To be defined.",
    },
    solution: {
      es: "Pendiente de definir.",
      en: "To be defined.",
    },
    features: {
      es: ["Pendiente de definir"],
      en: ["To be defined"],
    },
    architecture: {
      es: ["Pendiente de definir"],
      en: ["To be defined"],
    },
    technologies: [],
    links: [],
  },
  {
    slug: "tienda-online-pendiente",
    name: "Tienda online",
    category: "e-commerce",
    status: "por-confirmar",
    tone: "sand",
    featured: false,
    provisional: true,
    placeholder: true,
    summary: {
      es: "Descripción pendiente. Espacio reservado para una tienda online.",
      en: "Description pending. Space reserved for an online store.",
    },
    problem: {
      es: "Pendiente de definir.",
      en: "To be defined.",
    },
    solution: {
      es: "Pendiente de definir.",
      en: "To be defined.",
    },
    features: {
      es: ["Pendiente de definir"],
      en: ["To be defined"],
    },
    architecture: {
      es: ["Pendiente de definir"],
      en: ["To be defined"],
    },
    technologies: [],
    links: [],
  },
  {
    slug: "integracion-api-pendiente",
    name: "Integración con API",
    category: "integraciones",
    status: "por-confirmar",
    tone: "stone",
    featured: false,
    provisional: true,
    placeholder: true,
    summary: {
      es: "Descripción pendiente. Espacio reservado para una integración entre servicios.",
      en: "Description pending. Space reserved for a service integration.",
    },
    problem: {
      es: "Pendiente de definir.",
      en: "To be defined.",
    },
    solution: {
      es: "Pendiente de definir.",
      en: "To be defined.",
    },
    features: {
      es: ["Pendiente de definir"],
      en: ["To be defined"],
    },
    architecture: {
      es: ["Pendiente de definir"],
      en: ["To be defined"],
    },
    technologies: [],
    links: [],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getStack(): string[] {
  return Array.from(new Set(projects.flatMap((project) => project.technologies)));
}
