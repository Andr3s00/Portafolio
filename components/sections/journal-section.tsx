
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

export function JournalSection({
  locale,
}: {
  locale: "es" | "en";
}) {
  const isSpanish = locale === "es";

  return (
    <section className="border-t py-24">
      <Container>
        <SectionHeading
          eyebrow={isSpanish ? "Ideas y aprendizajes" : "Ideas and learnings"}
          title={isSpanish ? "Bitácora técnica" : "Technical journal"}
          description={
            isSpanish
              ? "Notas sobre ingeniería, arquitectura, desarrollo y tecnología."
              : "Notes about engineering, architecture, development and technology."
          }
        />

        <p className="text-muted-foreground">
          {isSpanish
            ? "Próximamente: artículos, tutoriales y experiencias."
            : "Coming soon: articles, tutorials and experiences."}
        </p>

        <Link
          href={`/${locale}/journal`}
          className="mt-6 inline-block text-sm font-medium underline underline-offset-4"
        >
          {isSpanish ? "Visitar bitácora" : "Visit journal"}
        </Link>
      </Container>
    </section>
  );
}
