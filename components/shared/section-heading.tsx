interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl md:mb-16">
      {eyebrow && (
        <p className="mb-4 text-sm text-muted-foreground">{eyebrow}</p>
      )}

      <h2
        id={id}
        className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl"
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
