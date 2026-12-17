import Link from "next/link";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectVisual } from "@/components/projects/project-visual";
import { ContactBand } from "@/components/shared/contact-band";
import { Grid, GridSection } from "@/components/shared/grid";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { cn } from "@/lib/utils";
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
      <GridSection>
        <Grid>
          <div className="col-span-4 pt-16 pb-10 grid-gutter md:col-span-6 md:pt-24 md:pb-14 lg:col-span-8">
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
          </div>
        </Grid>
      </GridSection>

      <GridSection>
        <Grid>
          <div className="col-span-4 py-10 grid-gutter md:col-span-8 lg:col-span-12">
            <ProjectVisual
              project={project}
              locale={locale}
              className="aspect-[4/3] md:aspect-[16/9]"
            />
          </div>
        </Grid>

        {project.provisional && (
          <Grid className="border-t border-grid-line">
            <div className="col-span-4 py-6 grid-gutter md:col-span-8 lg:col-span-12">
              <div className="rounded-2xl border border-dashed px-6 py-5">
                <p className="font-medium">{copy.provisionalTitle}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {copy.provisionalText}
                </p>
              </div>
            </div>
          </Grid>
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
          <div className="grid gap-5 sm:grid-cols-2">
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
      </GridSection>

      <GridSection>
        <Grid className="border-b border-grid-line">
          <div className="col-span-4 py-14 grid-gutter md:col-span-8 lg:col-span-12">
            <h2 className="text-3xl font-medium tracking-[-0.03em]">
              {copy.others}
            </h2>
          </div>
        </Grid>

        <Grid>
          {others.slice(0, 2).map((other, index) => (
            <div
              key={other.slug}
              className={cn(
                "col-span-4 py-10 grid-gutter md:col-span-4 md:py-14 lg:col-span-6",
                index > 0 &&
                  "border-t border-grid-line md:border-t-0 md:border-l"
              )}
            >
              <ProjectCard project={other} locale={locale} />
            </div>
          ))}
        </Grid>
      </GridSection>

      <ContactBand locale={locale} />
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
    <Grid className="border-t border-grid-line">
      <div className="col-span-4 pt-6 pb-2 grid-gutter md:col-span-3 md:py-10 lg:col-span-4 lg:py-12">
        <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      </div>
      <div className="col-span-4 border-t border-grid-line pb-10 pt-4 grid-gutter md:col-span-5 md:border-t-0 md:border-l md:py-10 lg:col-span-8 lg:py-12">
        {children}
      </div>
    </Grid>
  );
}
