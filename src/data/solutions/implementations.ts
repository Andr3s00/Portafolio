import type { SolutionImplementation } from "@/src/data/types";

// Implementaciones seleccionadas. Solo se enlazan fichas de proyecto existentes;
// Wompi Integration no tiene todavía una ficha pública verificada.
export const implementations: SolutionImplementation[] = [
  {
    id: "digiturno",
    name: "Digiturno",
    description: {
      es: "Una solución para gestionar turnos, atención al cliente y operaciones de servicio.",
      en: "A solution for managing queues, customer service, and service operations.",
    },
    capabilities: ["aplicaciones-web", "sistemas-empresariales"],
    projectSlug: "digiturno",
  },
  {
    id: "poliedro-billing",
    name: "Poliedro Billing",
    description: {
      es: "Una API de facturación diseñada para soportar operaciones de facturación e integraciones con sistemas empresariales.",
      en: "A billing API designed to support invoicing operations and business system integrations.",
    },
    capabilities: ["sistemas-empresariales", "facturacion"],
    projectSlug: "poliedro-billing",
  },
  {
    id: "wompi-integration",
    name: "Wompi Integration",
    description: {
      es: "Integración de pasarela de pagos dentro de una plataforma de comercio electrónico.",
      en: "Payment gateway integration within an e-commerce platform.",
    },
    capabilities: ["integraciones", "tiendas-online"],
  },
];
