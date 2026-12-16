import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { cn } from "@/lib/utils";
import type { Project, ProjectTone } from "@/src/data/types";

const frameTones: Record<ProjectTone, string> = {
  ink: "bg-primary text-primary-foreground border-primary",
  stone: "bg-tone-stone text-foreground border-border",
  sand: "bg-tone-sand text-foreground border-border",
  neutral: "bg-tone-neutral text-foreground border-border",
};

const blockTones: Record<ProjectTone, string> = {
  ink: "bg-background/14",
  stone: "bg-foreground/10",
  sand: "bg-foreground/10",
  neutral: "bg-foreground/10",
};

interface ProjectVisualProps {
  project: Project;
  locale: Locale;
  className?: string;
}

// Muestra la captura real cuando existe. Si no, usa una vista previa abstracta
// sin datos ni texto inventados. La proporción la decide cada llamador.
export function ProjectVisual({
  project,
  locale,
  className,
}: ProjectVisualProps) {
  if (project.image) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border bg-tone-sand",
          className
        )}
      >
        <Image
          src={project.image.src}
          alt={localize(project.image.alt, locale)}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  const block = blockTones[project.tone];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden rounded-2xl border",
        frameTones[project.tone],
        className
      )}
    >
      <div className="flex h-11 items-center justify-between border-b border-current/10 px-5">
        <span className="font-mono text-[11px] tracking-tight opacity-70">
          {project.name}
        </span>
        <span className="size-1.5 rounded-full bg-current opacity-50" />
      </div>

      <div className="absolute inset-x-0 top-11 bottom-0 flex">
        <div className="flex w-[24%] flex-col gap-3 border-r border-current/10 p-5">
          <span className={cn("h-2 w-4/5 rounded-full", block)} />
          <span className={cn("h-2 w-3/5 rounded-full", block)} />
          <span className={cn("h-2 w-2/3 rounded-full", block)} />
          <span className={cn("h-2 w-1/2 rounded-full", block)} />
        </div>

        <div className="flex flex-1 flex-col gap-6 p-6 md:p-8">
          <div className="flex items-end justify-between">
            <span className={cn("h-4 w-2/5 rounded-full", block)} />
            <span className={cn("h-7 w-20 rounded-full", block)} />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <span className={cn("h-16 rounded-xl", block)} />
            <span className={cn("h-16 rounded-xl", block)} />
            <span className={cn("h-16 rounded-xl", block)} />
          </div>

          <div className="flex flex-col gap-3">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="flex items-center gap-4">
                <span className={cn("size-3 rounded-full", block)} />
                <span className={cn("h-2 flex-1 rounded-full", block)} />
                <span className={cn("h-2 w-16 rounded-full", block)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
