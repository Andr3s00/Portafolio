import Link from "next/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { getCategory } from "@/src/data/projects/categories";
import type { Project, ProjectStatus } from "@/src/data/types";

const statusLabels: Record<Locale, Record<ProjectStatus, string>> = {
  es: {
    produccion: "En producción",
    desarrollo: "En desarrollo",
    demo: "Demo disponible",
    "por-confirmar": "Estado por confirmar",
  },
  en: {
    produccion: "In production",
    desarrollo: "In development",
    demo: "Demo available",
    "por-confirmar": "Status to be confirmed",
  },
};

interface ProjectCardProps {
  project: Project;
  locale: Locale;
  size?: "large" | "regular";
  className?: string;
}

export function ProjectCard({
  project,
  locale,
  size = "regular",
  className,
}: ProjectCardProps) {
  const isSpanish = locale === "es";
  const category = localize(getCategory(project.category).label, locale);

  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      className={cn("group flex flex-col gap-6 outline-none", className)}
    >
      <div className="relative overflow-hidden rounded-2xl">
        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02] group-focus-visible:scale-[1.02]">
          <ProjectVisual
            project={project}
            className={size === "large" ? "aspect-[16/11]" : "aspect-[4/3]"}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 px-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span>{category}</span>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <span>{statusLabels[locale][project.status]}</span>
        </div>

        <h3
          className={cn(
            "font-medium leading-tight tracking-[-0.02em] transition-colors group-hover:text-brand",
            size === "large" ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"
          )}
        >
          {project.name}
        </h3>

        <p className="max-w-md text-base leading-7 text-muted-foreground">
          {localize(project.summary, locale)}
        </p>

        {project.technologies.length > 0 && (
          <p className="font-mono text-xs text-muted-foreground">
            {project.technologies.join(" · ")}
          </p>
        )}

        <span className="mt-1 text-sm font-medium underline-offset-4 group-hover:underline">
          {isSpanish ? "Ver proyecto" : "View project"}
        </span>
      </div>
    </Link>
  );
}
