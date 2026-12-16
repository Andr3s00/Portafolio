import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import type { ProductStatus } from "@/src/data/types";

const statusLabels: Record<Locale, Record<ProductStatus, string>> = {
  es: {
    available: "Disponible",
    "in-development": "En desarrollo",
    "coming-soon": "Próximamente",
  },
  en: {
    available: "Available",
    "in-development": "In Development",
    "coming-soon": "Coming Soon",
  },
};

const dotStyles: Record<ProductStatus, string> = {
  available: "bg-foreground",
  "in-development": "bg-muted-foreground",
  "coming-soon": "border border-muted-foreground bg-transparent",
};

interface ProductStatusBadgeProps {
  status: ProductStatus;
  locale: Locale;
  className?: string;
}

export function ProductStatusBadge({
  status,
  locale,
  className,
}: ProductStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "h-auto gap-2 rounded-full border-border bg-background px-2.5 py-1 text-xs font-normal text-muted-foreground",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", dotStyles[status])}
      />
      {statusLabels[locale][status]}
    </Badge>
  );
}
