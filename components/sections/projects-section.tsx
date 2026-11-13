
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

const featuredProjects = [
  {
    title: "Poliedro Billing",
    description: "Integración y gestión de facturación electrónica.",
    technologies: ".NET · C# · MySQL",
    href: "/projects/poliedro-billing",
  },
  {
    title: "Digiturno",
    description: "Gestión de turnos y atención al usuario.",
    technologies: "Laravel · Livewire · MySQL",
    href: "/projects/digiturno",
  },
];

export function ProjectsSection({
  locale,
}: {
  locale: "es" | "en";
}) {
  const isSpanish = locale === "es";

  return (
    <section className="border-t py-24">
      <Container>
        <SectionHeading
          eyebrow={isSpanish ? "Trabajo seleccionado" : "Selected work"}
          title={isSpanish ? "Proyectos destacados" : "Featured projects"}
          description={
            isSpanish
              ? "Algunos proyectos en los que he trabajado y las soluciones que he construido."
              : "A selection of projects and solutions I have worked on."
          }
        />

        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.title}
              className="rounded-lg border p-6 transition-colors hover:bg-muted/40"
            >
              <p className="text-sm text-muted-foreground">
                {project.technologies}
              </p>

              <h3 className="mt-5 text-2xl font-semibold">
                {project.title}
              </h3>

              <p className="mt-3 text-muted-foreground">
                {project.description}
              </p>

              <Link
                href={`/${locale}${project.href}`}
                className="mt-6 inline-block text-sm font-medium underline underline-offset-4"
              >
                {isSpanish ? "Ver proyecto" : "View project"}
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
