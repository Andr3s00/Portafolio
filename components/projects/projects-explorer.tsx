"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { projectCategories } from "@/src/data/projects/categories";
import type { Project, ProjectCategoryId } from "@/src/data/types";

interface ProjectsExplorerProps {
  projects: Project[];
  locale: Locale;
}

// Alterna entre tamaños grandes y medianos en una cuadrícula de 12 columnas.
// Un índice que cae en {0, 3} mod 4 es grande; así las filas se completan sin huecos.
function getSpan(index: number, total: number, size: "large" | "regular") {
  const isLoneLast = total % 2 === 1 && index === total - 1;

  if (isLoneLast) return "md:col-span-12";
  return size === "large" ? "md:col-span-7" : "md:col-span-5";
}

export function ProjectsExplorer({ projects, locale }: ProjectsExplorerProps) {
  const [active, setActive] = useState<ProjectCategoryId | "all">("all");
  const isSpanish = locale === "es";

  const visible =
    active === "all"
      ? projects
      : projects.filter((project) => project.category === active);

  const filters = projectCategories.filter((category) =>
    projects.some((project) => project.category === category.id)
  );

  return (
    <div className="flex flex-col gap-12">
      <div
        role="group"
        aria-label={isSpanish ? "Filtrar por categoría" : "Filter by category"}
        className="flex flex-wrap gap-2"
      >
        {[
          { id: "all" as const, label: isSpanish ? "Todos" : "All" },
          ...filters.map((category) => ({
            id: category.id,
            label: localize(category.label, locale),
          })),
        ].map((filter) => {
          const pressed = active === filter.id;

          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(filter.id)}
              className={cn(
                "h-9 rounded-full border px-4 text-sm transition-colors",
                pressed
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-x-8 gap-y-16 md:grid-cols-12">
        {visible.map((project, index) => {
          const size = [0, 3].includes(index % 4) ? "large" : "regular";

          return (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              size={size}
              className={getSpan(index, visible.length, size)}
            />
          );
        })}
      </div>
    </div>
  );
}
