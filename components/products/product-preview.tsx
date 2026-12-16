import Image from "next/image";
import { ProjectVisual } from "@/components/projects/project-visual";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { getProject } from "@/src/data/projects/projects";
import type { Product } from "@/src/data/types";

interface ProductPreviewProps {
  product: Product;
  locale: Locale;
  className?: string;
}

// Muestra la imagen real cuando exista. Mientras tanto usa la vista previa
// abstracta del proyecto relacionado o un placeholder neutro, sin simular
// capturas de interfaz con datos inventados.
export function ProductPreview({
  product,
  locale,
  className,
}: ProductPreviewProps) {
  if (product.image) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border bg-tone-sand",
          className
        )}
      >
        <Image
          src={product.image.src}
          alt={localize(product.image.alt, locale)}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  const project = product.projectSlug
    ? getProject(product.projectSlug)
    : undefined;

  if (project) {
    return (
      <ProjectVisual project={project} locale={locale} className={className} />
    );
  }

  const isSpanish = locale === "es";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center justify-center rounded-2xl border border-dashed border-border bg-tone-sand",
        className
      )}
    >
      <span className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground">
        {isSpanish ? "Vista previa próximamente" : "Preview coming soon"}
      </span>
    </div>
  );
}
