import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { ContactBand } from "@/components/shared/contact-band";
import { Container } from "@/components/shared/container";
import type { Locale } from "@/lib/i18n";
import { projects } from "@/src/data/projects/projects";

type Props = {
  params: Promise<{ locale: Locale }>;
};

const copy = {
  es: {
    title: "Proyectos",
    description:
      "Trabajo seleccionado, proyectos de software y exploraciones técnicas. Cada proyecto representa una idea, un desafío y la ingeniería detrás de su implementación.",
    metaDescription:
      "Trabajo seleccionado de EVELCUBE: proyectos de clientes, código abierto, proyectos personales y exploraciones técnicas.",
    ctaTitle: "¿Tienes un proyecto en mente?",
    ctaDescription: "Construyamos algo significativo.",
    cta: "Iniciar una conversación",
  },
  en: {
    title: "Projects",
    description:
      "Selected work, software projects, and technical explorations. Each project represents an idea, a challenge, and the engineering behind its implementation.",
    metaDescription:
      "Selected EVELCUBE work: client projects, open source, personal projects, and technical explorations.",
    ctaTitle: "Have a project in mind?",
    ctaDescription: "Let's build something meaningful.",
    cta: "Start a conversation",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const text = copy[locale];

  return {
    title: text.title,
    description: text.metaDescription,
  };
}

export default function ProjectsPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProjectsContent params={params} />
    </Suspense>
  );
}

async function ProjectsContent({ params }: Props) {
  const { locale } = await params;
  const text = copy[locale];

  return (
    <>
      <section className="pt-16 pb-16 md:pt-24 md:pb-20">
        <Container>
          <h1 className="text-6xl font-medium leading-[0.95] tracking-[-0.045em] md:text-8xl">
            {text.title}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">
            {text.description}
          </p>
        </Container>
      </section>

      <section className="pb-32">
        <Container>
          <ProjectsExplorer projects={projects} locale={locale} />
        </Container>
      </section>

      <ContactBand
        locale={locale}
        title={text.ctaTitle}
        description={text.ctaDescription}
        cta={text.cta}
      />
    </>
  );
}
