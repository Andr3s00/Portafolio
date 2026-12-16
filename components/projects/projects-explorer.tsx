"use client";

import { useState } from "react";
import { ProjectCompactEntry } from "@/components/projects/project-compact-entry";
import { ProjectShowcase } from "@/components/projects/project-showcase";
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
    (project) => !project.featured && project.technologies.length > 0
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
    <div className="flex flex-col gap-14 md:gap-20">
      <div className="border-y border-border py-6 md:py-8">
        <div className="flex flex-col gap-4 md:flex-row md:gap-10">
          <p className="text-sm text-muted-foreground md:w-32 md:shrink-0">
            {isSpanish ? "Categorías" : "Categories"}
          </p>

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
      </div>

      {!hasResults ? (
        <div className="border-y border-border py-16 md:py-24">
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
      ) : (
        <>
          {visibleFeatured.length > 0 && (
            <section aria-labelledby="featured-projects-title">
              <h2
                id="featured-projects-title"
                className="text-sm text-muted-foreground"
              >
                {isSpanish ? "Proyectos destacados" : "Featured Projects"}
              </h2>

              <div className="mt-4 border-t border-border">
                {visibleFeatured.map((project, index) => (
                  <div key={project.slug} className="border-b border-border">
                    <ProjectShowcase
                      project={project}
                      locale={locale}
                      index={index}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {visibleMore.length > 0 && (
            <section aria-labelledby="more-projects-title">
              <h2
                id="more-projects-title"
                className="text-sm text-muted-foreground"
              >
                {isSpanish ? "Más proyectos" : "More Projects"}
              </h2>

              <ul className="mt-4 border-t border-border">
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
