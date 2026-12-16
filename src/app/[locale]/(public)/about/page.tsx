
import type { Metadata } from "next";
import { Suspense } from "react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ContactBand } from "@/components/shared/contact-band";
import { Container } from "@/components/shared/container";
import type { Locale } from "@/lib/i18n";
import { getStack } from "@/src/data/projects/projects";
import { profile } from "@/src/data/profile/profile";

type Props = {
  params: Promise<{ locale: Locale }>;
};

const approach = {
  es: [
    {
      title: "Entender el proceso",
      text: "Antes de elegir tecnologías, reviso cómo trabaja el equipo, qué datos existen y dónde se pierde tiempo.",
    },
    {
      title: "Diseñar la arquitectura",
      text: "Separo responsabilidades, defino los datos y las integraciones para que el sistema pueda crecer sin reescribirse.",
    },
    {
      title: "Operar y mantener",
      text: "Un sistema sólo sirve si funciona en producción. Me ocupo del despliegue, la infraestructura y el mantenimiento.",
    },
  ],
  en: [
    {
      title: "Understand the process",
      text: "Before choosing technologies, I review how the team works, what data exists and where time is lost.",
    },
    {
      title: "Design the architecture",
      text: "I separate responsibilities and define data and integrations so the system can grow without being rewritten.",
    },
    {
      title: "Operate and maintain",
      text: "A system only matters if it works in production. I take care of deployment, infrastructure and maintenance.",
    },
  ],
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: locale === "es" ? "Sobre mí" : "About me",
    description: profile.bio[locale][0],
  };
}

export default function AboutPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AboutContent params={params} />
    </Suspense>
  );
}

async function AboutContent({ params }: Props) {
  const { locale } = await params;
  const isSpanish = locale === "es";

  return (
    <>
      <section className="pt-16 pb-24 md:pt-24 md:pb-32">
        <Container>
          <p className="text-sm text-muted-foreground">{profile.role[locale]}</p>

          <BrandLogo
            className="mt-6 h-14 w-auto md:h-20"
            sizes="(min-width: 768px) 96px, 64px"
          />

          <h1 className="mt-6 max-w-4xl text-6xl font-medium leading-[0.95] tracking-[-0.045em] text-balance md:text-8xl">
            {profile.name}
          </h1>

          <div className="mt-16 grid gap-10 md:grid-cols-12">
            <p className="text-3xl leading-[1.25] tracking-[-0.02em] text-balance md:col-span-8 md:text-4xl">
              {profile.bio[locale][0]}
            </p>
            <p className="text-lg leading-8 text-muted-foreground md:col-span-4 md:col-start-9 md:self-end">
              {profile.bio[locale][1]}
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-24 md:py-32">
        <Container>
          <p className="mb-12 text-sm text-muted-foreground md:mb-16">
            {isSpanish ? "Mi enfoque" : "My approach"}
          </p>

          <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
            {approach[locale].map((step) => (
              <li key={step.title} className="flex flex-col gap-4 border-t border-foreground pt-6">
                <h2 className="text-2xl font-medium tracking-[-0.02em]">
                  {step.title}
                </h2>
                <p className="text-base leading-7 text-muted-foreground">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-border py-24 md:py-32">
        <Container>
          <div className="grid gap-10 md:grid-cols-12">
            <p className="text-sm text-muted-foreground md:col-span-4">
              {isSpanish ? "Tecnologías que uso" : "Technologies I use"}
            </p>
            <ul className="flex flex-wrap gap-2 md:col-span-8">
              {getStack().map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border px-4 py-2 font-mono text-sm"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ContactBand locale={locale} />
    </>
  );
}
