import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-2xl md:mb-16", className)}>
      {eyebrow && (
        <p className="mb-4 text-sm text-muted-foreground">{eyebrow}</p>
      )}

      <h2
        id={id}
        className="text-[clamp(1.875rem,9.5vw,2.25rem)] font-medium leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl"
      >
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
