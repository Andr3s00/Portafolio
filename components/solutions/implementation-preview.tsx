import Link from "next/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import { Grid } from "@/components/shared/grid";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { cn } from "@/lib/utils";
import { getProject } from "@/src/data/projects/projects";
import { solutions } from "@/src/data/solutions/solutions";
import type { SolutionImplementation } from "@/src/data/types";

const copy = {
  es: {
    capabilities: "Capacidades relacionadas",
    viewProject: "Ver ficha del proyecto",
  },
  en: {
    capabilities: "Related capabilities",
    viewProject: "View project details",
  },
} as const;

const solutionTitles = new Map(
  solutions.map((solution) => [solution.id, solution.title])
);

interface ImplementationPreviewProps {
  implementation: SolutionImplementation;
  locale: Locale;
  index: number;
}

export function ImplementationPreview({
  implementation,
  locale,
  index,
}: ImplementationPreviewProps) {
  const text = copy[locale];
  const project = implementation.projectSlug
    ? getProject(implementation.projectSlug)
    : undefined;
  const reversed = index % 2 === 1;
  const capabilities = implementation.capabilities
    .map((id) => ({ id, title: solutionTitles.get(id) }))
    .filter(
      (
        capability
      ): capability is { id: string; title: NonNullable<typeof capability.title> } =>
        Boolean(capability.title)
    );

  return (
    <Grid
      as="article"
      id={implementation.id}
      className="scroll-mt-24 border-b border-grid-line last:border-b-0"
    >
      <div
        className={cn(
          "col-span-4 flex flex-col items-start py-10 grid-gutter md:row-start-1 md:py-14",
          project
            ? reversed
              ? "md:col-span-3 md:col-start-6 lg:col-span-5 lg:col-start-8"
              : "md:col-span-3 md:col-start-1 lg:col-span-5 lg:col-start-1"
            : "md:col-span-8 lg:col-span-7"
        )}
      >
        <h3 className="text-3xl font-medium leading-[1.05] tracking-[-0.035em] md:text-4xl">
          {implementation.name}
        </h3>

        <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">
          {localize(implementation.description, locale)}
        </p>

        {capabilities.length > 0 && (
          <div className="mt-7 w-full border-t border-grid-line pt-5">
            <p className="text-sm text-muted-foreground">{text.capabilities}</p>
            <ul className="mt-2 flex flex-wrap gap-x-1.5 text-sm">
              {capabilities.map((capability) => (
                <li
                  key={capability.id}
                  className="after:content-[','] last:after:content-none"
                >
                  <a
                    href={`#${capability.id}`}
                    className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    {localize(capability.title, locale)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {project && implementation.projectSlug && (
          <Link
            href={`/${locale}/projects/${implementation.projectSlug}`}
            className="mt-7 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {text.viewProject}
          </Link>
        )}
      </div>

      {project && (
        <div
          className={cn(
            "col-span-4 border-t border-grid-line pt-10 pb-12 grid-gutter md:row-start-1 md:border-t-0 md:py-14",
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
      )}
    </Grid>
  );
}
