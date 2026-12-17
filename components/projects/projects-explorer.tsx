"use client";

import { useState } from "react";
import { ProjectCompactEntry } from "@/components/projects/project-compact-entry";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { Grid } from "@/components/shared/grid";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { projectMenuCategories } from "@/src/data/navigation/mega-menu";
import type { Project, ProjectGroupId } from "@/src/data/types";

interface ProjectsExplorerProps {
  projects: Project[];
  locale: Locale;
}

export function ProjectsExplorer({ projects, locale }: ProjectsExplorerProps) {
  const [active, setActive] = useState<ProjectGroupId | "all">("all");
  const isSpanish = locale === "es";

  const featuredProjects = projects.filter((project) => project.featured);
  const moreProjects = projects.filter(
    (project) => !project.featured && !project.placeholder
  );

  const visibleFeatured =
    active === "all"
      ? featuredProjects
      : featuredProjects.filter((project) => project.group === active);
  const visibleMore =
    active === "all"
      ? moreProjects
      : moreProjects.filter((project) => project.group === active);

  const filters = [
    {
      id: "all" as const,
      label: isSpanish ? "Todos los proyectos" : "All Projects",
      description: isSpanish
        ? "Trabajo seleccionado de EVELCUBE entre proyectos de clientes, código abierto, proyectos personales y exploraciones técnicas."
        : "Selected EVELCUBE work across client projects, open source, personal projects, and technical explorations.",
    },
    ...projectMenuCategories.map((category) => ({
      id: category.id as ProjectGroupId,
      label: localize(category.title, locale),
      description: localize(category.description, locale),
    })),
  ];

  const activeFilter = filters.find((filter) => filter.id === active);
  const hasResults = visibleFeatured.length > 0 || visibleMore.length > 0;

  return (
    <div>
      <Grid className="border-b border-grid-line">
        <div className="col-span-4 pt-6 grid-gutter md:col-span-2 md:py-8">
          <p className="text-sm text-muted-foreground">
            {isSpanish ? "Categorías" : "Categories"}
          </p>
        </div>

        <div className="col-span-4 border-t border-grid-line pb-6 grid-gutter md:col-span-6 md:border-t-0 md:border-l md:py-8">
          <div className="flex flex-col gap-3">
            <div
              role="group"
              aria-label={
                isSpanish
                  ? "Filtrar proyectos por categoría"
                  : "Filter projects by category"
              }
              className="flex flex-wrap gap-x-6 gap-y-3"
            >
              {filters.map((filter) => {
                const pressed = active === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setActive(filter.id)}
                    className={cn(
                      "rounded-sm text-left text-sm underline-offset-[6px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                      pressed
                        ? "font-medium text-foreground underline"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            {activeFilter?.description && (
              <p className="max-w-xl text-sm leading-6 text-muted-foreground">
                {activeFilter.description}
              </p>
            )}
          </div>
        </div>
      </Grid>

      {!hasResults ? (
        <Grid>
          <div className="col-span-4 border-b border-grid-line py-16 grid-gutter md:col-span-8 md:py-24">
            <p className="text-lg leading-8 text-muted-foreground">
              {isSpanish
                ? "Todavía no hay proyectos en esta categoría."
                : "There are no projects in this category yet."}
            </p>
            <button
              type="button"
              onClick={() => setActive("all")}
              className="mt-4 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {isSpanish ? "Ver todos los proyectos" : "View all projects"}
            </button>
          </div>
        </Grid>
      ) : (
        <>
          {visibleFeatured.length > 0 && (
            <section aria-labelledby="featured-projects-title">
              <Grid>
                <div className="col-span-4 pt-10 pb-4 grid-gutter md:col-span-8 md:pt-12 md:pb-5">
                  <h2
                    id="featured-projects-title"
                    className="text-sm text-muted-foreground"
                  >
                    {isSpanish ? "Proyectos destacados" : "Featured Projects"}
                  </h2>
                </div>
              </Grid>

              <div>
                {visibleFeatured.map((project, index) => (
                  <ProjectShowcase
                    key={project.slug}
                    project={project}
                    locale={locale}
                    index={index}
                  />
                ))}
              </div>
            </section>
          )}

          {visibleMore.length > 0 && (
            <section aria-labelledby="more-projects-title">
              <Grid>
                <div className="col-span-4 pt-10 pb-4 grid-gutter md:col-span-8 md:pt-12 md:pb-5">
                  <h2
                    id="more-projects-title"
                    className="text-sm text-muted-foreground"
                  >
                    {isSpanish ? "Más proyectos" : "More Projects"}
                  </h2>
                </div>
              </Grid>

              <ul>
                {visibleMore.map((project) => (
                  <ProjectCompactEntry
                    key={project.slug}
                    project={project}
                    locale={locale}
                  />
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}
