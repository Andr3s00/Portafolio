
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

export function AboutSection({
  locale,
}: {
  locale: "es" | "en";
}) {
  const isSpanish = locale === "es";

  return (
    <section className="border-t py-24">
      <Container>
        <SectionHeading
          eyebrow={isSpanish ? "Un poco sobre mí" : "A little about me"}
          title={isSpanish ? "Ingeniería con propósito." : "Engineering with purpose."}
        />

        <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
          {isSpanish
            ? "Me interesa diseñar y construir software útil, mantenible y escalable. Disfruto comprender los problemas, explorar alternativas y convertir ideas en soluciones concretas."
            : "I enjoy designing and building useful, maintainable and scalable software. I like understanding problems, exploring alternatives and turning ideas into practical solutions."}
        </p>
      </Container>
    </section>
  );
}
