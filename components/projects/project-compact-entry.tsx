import Link from "next/link";
import { Grid } from "@/components/shared/grid";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { projectMenuCategories } from "@/src/data/navigation/mega-menu";
import type { Project } from "@/src/data/types";

interface ProjectCompactEntryProps {
  project: Project;
  locale: Locale;
}

export function ProjectCompactEntry({
  project,
  locale,
}: ProjectCompactEntryProps) {
  const isSpanish = locale === "es";
  const category = project.group
    ? projectMenuCategories.find((item) => item.id === project.group)?.title
    : undefined;
  const categoryLabel = category ? localize(category, locale) : undefined;
  const type = project.type ? localize(project.type, locale) : undefined;
  const links = project.links ?? [];

  return (
    <Grid as="li" className="border-b border-grid-line">
      <div className="col-span-4 py-7 grid-gutter md:col-span-5 md:py-8 lg:col-span-7">
        <h3 className="text-xl font-medium tracking-[-0.02em]">
          {project.name}
        </h3>
        {(categoryLabel || type) && (
          <p className="mt-1 flex flex-wrap gap-x-2 text-sm text-muted-foreground">
            {categoryLabel && <span>{categoryLabel}</span>}
            {categoryLabel && type && (
              <span aria-hidden="true" className="text-border">
                /
              </span>
            )}
            {type && <span>{type}</span>}
          </p>
        )}
        <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
          {localize(project.summary, locale)}
        </p>
      </div>

      <div className="col-span-4 border-t border-grid-line py-6 grid-gutter md:col-span-3 md:border-t-0 md:border-l md:py-8 lg:col-span-5">
        {project.technologies.length > 0 && (
          <p className="font-mono text-xs leading-5 text-muted-foreground">
            {project.technologies.join(" · ")}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <Link
            href={`/${locale}/projects/${project.slug}`}
            className="rounded-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {isSpanish ? "Ver proyecto" : "View project"}
          </Link>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {localize(link.label, locale)}
            </a>
          ))}
        </div>
      </div>
    </Grid>
  );
}
