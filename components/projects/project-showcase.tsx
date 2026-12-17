import Link from "next/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import { Grid } from "@/components/shared/grid";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { projectMenuCategories } from "@/src/data/navigation/mega-menu";
import type { Project } from "@/src/data/types";

const copy = {
  es: {
    problem: "Problema y contexto",
    solution: "Solución e implementación",
    contribution: "Contribución de desarrollo",
    technologies: "Tecnologías",
    view: "Ver proyecto",
  },
  en: {
    problem: "Problem and context",
    solution: "Solution and implementation",
    contribution: "Development contribution",
    technologies: "Technologies",
    view: "View project",
  },
} as const;

const groupTitles = new Map(
  projectMenuCategories.map((category) => [category.id, category.title])
);

interface ProjectShowcaseProps {
  project: Project;
  locale: Locale;
  index: number;
}

export function ProjectShowcase({
  project,
  locale,
  index,
}: ProjectShowcaseProps) {
  const text = copy[locale];
  const reversed = index % 2 === 1;
  const categoryTitle = project.group
    ? groupTitles.get(project.group)
    : undefined;
  const category = categoryTitle ? localize(categoryTitle, locale) : undefined;
  const type = project.type ? localize(project.type, locale) : undefined;
  const contribution = project.contribution
    ? localize(project.contribution, locale)
    : undefined;
  const links = project.links ?? [];

  return (
    <Grid as="article" className="border-b border-grid-line">
      <div
        className={cn(
          "col-span-4 flex flex-col items-start py-10 grid-gutter md:row-start-1 md:py-16",
          reversed
            ? "md:col-span-3 md:col-start-6 lg:col-span-5 lg:col-start-8"
            : "md:col-span-3 md:col-start-1 lg:col-span-5 lg:col-start-1"
        )}
      >
        {category && (
          <p className="text-sm text-muted-foreground">{category}</p>
        )}

        <h3 className="mt-4 text-4xl font-medium leading-[1.05] tracking-[-0.035em] md:text-5xl">
          {project.name}
        </h3>

        {type && (
          <p className="mt-3 text-base font-medium text-foreground/75">
            {type}
          </p>
        )}

        <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
          {localize(project.summary, locale)}
        </p>

        <div className="mt-8 w-full border-t border-grid-line pt-5">
          <h4 className="text-sm text-muted-foreground">{text.problem}</h4>
          <p className="mt-2.5 max-w-lg text-base leading-7">
            {localize(project.problem, locale)}
          </p>
        </div>

        <div className="mt-7 w-full border-t border-grid-line pt-5">
          <h4 className="text-sm text-muted-foreground">{text.solution}</h4>
          <p className="mt-2.5 max-w-lg text-base leading-7">
            {localize(project.solution, locale)}
          </p>
        </div>

        {contribution && (
          <div className="mt-7 w-full border-t border-grid-line pt-5">
            <h4 className="text-sm text-muted-foreground">
              {text.contribution}
            </h4>
            <p className="mt-2.5 max-w-lg text-base leading-7">
              {contribution}
            </p>
          </div>
        )}

        {project.technologies.length > 0 && (
          <div className="mt-7 w-full border-t border-grid-line pt-5">
            <h4 className="text-sm text-muted-foreground">
              {text.technologies}
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        )}

        {(links.length > 0 || project.slug) && (
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href={`/${locale}/projects/${project.slug}`}
              className="rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {text.view}
            </Link>

            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {localize(link.label, locale)}
              </a>
            ))}
          </div>
        )}
      </div>

      <div
        className={cn(
          "col-span-4 border-t border-grid-line pt-10 pb-12 grid-gutter md:row-start-1 md:border-t-0 md:py-16",
          reversed
            ? "md:col-span-4 md:col-start-1 md:border-r lg:col-span-6 lg:col-start-1 lg:border-r"
            : "md:col-span-4 md:col-start-5 md:border-l lg:col-span-6 lg:col-start-7 lg:border-l"
        )}
      >
        <ProjectVisual
          project={project}
          locale={locale}
          className="aspect-[4/3] w-full md:aspect-[16/11]"
        />
      </div>
    </Grid>
  );
}
