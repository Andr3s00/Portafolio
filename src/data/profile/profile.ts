import type { Profile } from "@/src/data/types";

// Correo y enlaces pendientes: sustituir por datos reales.
// Un enlace con `href: null` se muestra como pendiente de configurar.
export const profile: Profile = {
  name: "Andrés Javier Tellez Chacón",
  role: {
    es: "Ingeniero de sistemas y desarrollador de software",
    en: "Systems engineer and software developer",
  },
  bio: {
    es: [
      "Diseño y desarrollo software para empresas: aplicaciones web, sistemas de gestión, facturación electrónica e integraciones.",
      "Combino desarrollo e infraestructura de TI, así que puedo llevar un proyecto desde el código hasta su puesta en marcha y mantenimiento.",
    ],
    en: [
      "I design and build software for businesses: web applications, management systems, electronic invoicing and integrations.",
      "I combine software development with IT infrastructure, so I can take a project from code to launch and ongoing maintenance.",
    ],
  },
  email: "correo@ejemplo.com",
  links: [
    { label: "GitHub", href: null },
    { label: "LinkedIn", href: null },
  ],
};
