import Link from "next/link";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectVisual } from "@/components/projects/project-visual";
import { ContactBand } from "@/components/shared/contact-band";
import { Container } from "@/components/shared/container";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { getCategory } from "@/src/data/projects/categories";
import type { Project } from "@/src/data/types";

const labels = {
  es: {
    back: "Todos los proyectos",
    provisionalTitle: "Contenido provisional",
    provisionalText:
      "Los textos, funcionalidades y datos de este proyecto están pendientes de validar.",
    problem: "Problema",
    solution: "Solución",
    features: "Funcionalidades principales",
    architecture: "Arquitectura y aspectos técnicos",
    technologies: "Tecnologías",
    screenshots: "Capturas",
    screenshotPending: "Captura pendiente",
    links: "Enlaces",
    noLinks: "Todavía no hay demostración pública.",
    others: "Otros proyectos",
  },
  en: {
    back: "All projects",
    provisionalTitle: "Provisional content",
    provisionalText:
      "The text, features and data for this project are pending validation.",
    problem: "Problem",
    solution: "Solution",
    features: "Main features",
    architecture: "Architecture and technical notes",
    technologies: "Technologies",
    screenshots: "Screenshots",
    screenshotPending: "Screenshot pending",
    links: "Links",
    noLinks: "There is no public demo yet.",
    others: "Other projects",
  },
} as const;

interface ProjectDetailProps {
  project: Project;
  locale: Locale;
  others: Project[];
}

export function ProjectDetail({ project, locale, others }: ProjectDetailProps) {
  const copy = labels[locale];
  const category = localize(getCategory(project.category).label, locale);

  return (
    <>
      <section className="pt-16 pb-12 md:pt-24">
        <Container>
          <Link
            href={`/${locale}/projects`}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            ← {copy.back}
          </Link>

          <p className="mt-10 text-sm text-muted-foreground">{category}</p>

          <h1 className="mt-4 text-5xl font-medium leading-[1] tracking-[-0.045em] text-balance md:text-8xl">
            {project.name}
          </h1>

          <p className="mt-8 max-w-2xl text-xl leading-9 text-muted-foreground">
            {localize(project.summary, locale)}
          </p>

          {project.technologies.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      <Container>
        <ProjectVisual
          project={project}
          locale={locale}
          className="aspect-[4/3] md:aspect-[16/9]"
        />
      </Container>

      <Container className="pb-24">
        {project.provisional && (
          <div className="mt-8 rounded-2xl border border-dashed px-6 py-5">
            <p className="font-medium">{copy.provisionalTitle}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {copy.provisionalText}
            </p>
          </div>
        )}

        <DetailRow title={copy.problem}>
          <p className="text-xl leading-9">{localize(project.problem, locale)}</p>
        </DetailRow>

        <DetailRow title={copy.solution}>
          <p className="text-xl leading-9">{localize(project.solution, locale)}</p>
        </DetailRow>

        <DetailRow title={copy.features}>
          <ul className="divide-y border-y">
            {localize(project.features, locale).map((feature) => (
              <li key={feature} className="py-4 text-lg">
                {feature}
              </li>
            ))}
          </ul>
        </DetailRow>

        <DetailRow title={copy.architecture}>
          <ul className="flex flex-col gap-3 text-lg text-muted-foreground">
            {localize(project.architecture, locale).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </DetailRow>

        <DetailRow title={copy.screenshots}>
          <div className="grid gap-5 md:grid-cols-2">
            {[0, 1].map((slot) => (
              <div
                key={slot}
                className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed text-sm text-muted-foreground"
              >
                {copy.screenshotPending}
              </div>
            ))}
          </div>
        </DetailRow>

        <DetailRow title={copy.links}>
          {project.links.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({
                    variant: link.kind === "demo" ? "default" : "outline",
                    className: "h-11 rounded-full px-5 text-sm",
                  })}
                >
                  {localize(link.label, locale)}
                </a>
              ))}
            </div>
          ) : (
            <p className="text-lg text-muted-foreground">{copy.noLinks}</p>
          )}
        </DetailRow>

        <div className="mt-24 border-t pt-16">
          <h2 className="text-3xl font-medium tracking-[-0.03em]">
            {copy.others}
          </h2>

          <div className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {others.slice(0, 2).map((other) => (
              <ProjectCard key={other.slug} project={other} locale={locale} />
            ))}
          </div>
        </div>

      </Container>

      <div className="mt-24">
        <ContactBand locale={locale} />
      </div>
    </>
  );
}

function DetailRow({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 border-t border-border py-12 md:grid-cols-12 md:gap-8">
      <h2 className="text-sm font-medium text-muted-foreground md:col-span-4">
        {title}
      </h2>
      <div className="md:col-span-7 md:col-start-6">{children}</div>
    </div>
  );
}
