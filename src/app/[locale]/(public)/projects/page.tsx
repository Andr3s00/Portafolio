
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isSpanish = locale === "es";

  return {
    title: isSpanish ? "Proyectos" : "Projects",
    description: isSpanish
      ? "Aplicaciones web, SaaS, sistemas empresariales e integraciones desarrollados."
      : "Web applications, SaaS, business systems and integrations I have built.",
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
  const isSpanish = locale === "es";

  return (
    <>
      <section className="pt-16 pb-16 md:pt-24 md:pb-20">
        <Container>
          <h1 className="text-6xl font-medium leading-[0.95] tracking-[-0.045em] md:text-8xl">
            {isSpanish ? "Proyectos" : "Projects"}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">
            {isSpanish
              ? "Aplicaciones, productos y sistemas que he desarrollado. Filtra por tipo o abre un proyecto para ver sus funcionalidades."
              : "Applications, products and systems I have built. Filter by type or open a project to see its features."}
          </p>
        </Container>
      </section>

      <section className="pb-32">
        <Container>
          <ProjectsExplorer projects={projects} locale={locale} />
        </Container>
      </section>

      <ContactBand locale={locale} />
    </>
  );
}
