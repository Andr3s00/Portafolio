import Link from "next/link";
import { ProjectCard } from "@/components/projects/project-card";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Locale } from "@/lib/i18n";
import { projects } from "@/src/data/projects/projects";

export function ProjectsSection({ locale }: { locale: Locale }) {
  const isSpanish = locale === "es";
  const featured = projects.filter((project) => project.featured);

  return (
    <section className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading
          title={isSpanish ? "Proyectos destacados" : "Featured projects"}
          description={
            isSpanish
              ? "Sistemas que he desarrollado para empresas y productos propios."
              : "Systems I have built for businesses and own products."
          }
        />

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-12">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              size={index === 0 ? "large" : "regular"}
              className={index === 0 ? "md:col-span-7" : "md:col-span-5"}
            />
          ))}
        </div>

        <Link
          href={`/${locale}/projects`}
          className="mt-16 inline-block text-sm font-medium underline-offset-4 hover:underline"
        >
          {isSpanish ? "Ver todos los proyectos" : "View all projects"}
        </Link>
      </Container>
    </section>
  );
}
