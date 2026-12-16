import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { projects } from "@/src/data/projects/projects";
import { solutions } from "@/src/data/solutions/solutions";
import type { Solution } from "@/src/data/types";

interface SolutionListProps {
  locale: Locale;
  items?: Solution[];
}

export function SolutionList({ locale, items = solutions }: SolutionListProps) {
  const isSpanish = locale === "es";

  return (
    <ul className="border-t border-border">
      {items.map((solution) => {
        const related = projects.filter((project) =>
          solution.categories.includes(project.category)
        );

        return (
          <li
            id={solution.id}
            key={solution.id}
            className="grid scroll-mt-24 gap-5 border-b border-border py-10 md:grid-cols-12 md:gap-8 md:py-12"
          >
            <h3 className="text-2xl font-medium leading-tight tracking-[-0.02em] md:col-span-5 md:text-3xl">
              {localize(solution.title, locale)}
            </h3>

            <p className="text-base leading-7 text-muted-foreground md:col-span-4">
              {localize(solution.description, locale)}
            </p>

            {related.length > 0 && (
              <div className="flex flex-col gap-2 text-sm md:col-span-3">
                <span className="text-muted-foreground">
                  {isSpanish ? "Proyectos relacionados" : "Related projects"}
                </span>
                {related.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/${locale}/projects/${project.slug}`}
                    className="font-medium underline-offset-4 hover:underline"
                  >
                    {project.name}
                  </Link>
                ))}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
