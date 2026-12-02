
import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/shared/container";
import type { Locale } from "@/lib/i18n";
import { profile } from "@/src/data/profile/profile";

type Props = {
  params: Promise<{ locale: Locale }>;
};

const copy = {
  es: {
    title: "Hablemos.",
    description:
      "Cuéntame qué necesitas construir o qué proceso quieres mejorar. Te respondo con los siguientes pasos.",
    emailLabel: "Correo",
    linksLabel: "Perfiles",
    pending: "Pendiente de configurar",
    briefTitle: "Qué incluir en tu mensaje",
    brief: [
      "El problema o el proceso que quieres resolver.",
      "El tipo de solución: aplicación web, SaaS, sistema empresarial, tienda online o integración.",
      "Plazos aproximados y si ya tienes un sistema actual.",
    ],
    metaTitle: "Contacto",
    metaDescription:
      "Escríbeme para solicitar un desarrollo, proponer una colaboración o pedir información sobre mis proyectos.",
  },
  en: {
    title: "Let's talk.",
    description:
      "Tell me what you need to build or which process you want to improve. I will reply with the next steps.",
    emailLabel: "Email",
    linksLabel: "Profiles",
    pending: "Pending setup",
    briefTitle: "What to include in your message",
    brief: [
      "The problem or process you want to solve.",
      "The type of solution: web application, SaaS, business system, online store or integration.",
      "Approximate timeline and whether you already have a current system.",
    ],
    metaTitle: "Contact",
    metaDescription:
      "Get in touch to request a project, propose a collaboration or ask about my work.",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: copy[locale].metaTitle,
    description: copy[locale].metaDescription,
  };
}

export default function ContactPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ContactContent params={params} />
    </Suspense>
  );
}

async function ContactContent({ params }: Props) {
  const { locale } = await params;
  const text = copy[locale];

  return (
    <section className="pt-16 pb-32 md:pt-24">
      <Container>
        <h1 className="text-6xl font-medium leading-[0.95] tracking-[-0.045em] md:text-8xl">
          {text.title}
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">
          {text.description}
        </p>

        <div className="mt-20 border-t border-border pt-10">
          <p className="text-sm text-muted-foreground">{text.emailLabel}</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-block break-all text-3xl font-medium tracking-[-0.03em] underline-offset-8 transition-colors hover:text-brand hover:underline md:text-5xl"
          >
            {profile.email}
          </a>
        </div>

        <div className="mt-16 border-t border-border pt-10">
          <p className="text-sm text-muted-foreground">{text.linksLabel}</p>
          <ul className="mt-4 divide-y border-y">
            {profile.links.map((link) => (
              <li key={link.label} className="flex items-center justify-between py-5">
                <span className="text-lg font-medium">{link.label}</span>
                {link.href ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm underline-offset-4 hover:underline"
                  >
                    {link.href}
                  </a>
                ) : (
                  <span className="text-sm text-muted-foreground">{text.pending}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 border-t border-border pt-10">
          <h2 className="text-2xl font-medium tracking-[-0.02em]">{text.briefTitle}</h2>
          <ol className="mt-6 flex flex-col gap-4">
            {text.brief.map((item) => (
              <li key={item} className="max-w-2xl text-lg leading-8 text-muted-foreground">
                {item}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
