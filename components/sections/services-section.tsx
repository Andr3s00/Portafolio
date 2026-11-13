
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

export function ServicesSection({
  locale,
}: {
  locale: "es" | "en";
}) {
  const isSpanish = locale === "es";

  return (
    <section className="border-t py-24">
      <Container>
        <SectionHeading
          eyebrow={isSpanish ? "Colaboración" : "Collaboration"}
          title={isSpanish ? "¿Tienes un proyecto en mente?" : "Have a project in mind?"}
          description={
            isSpanish
              ? "Puedo ayudarte a analizar, diseñar y desarrollar soluciones de software adaptadas a tus necesidades."
              : "I can help you analyze, design and develop software solutions tailored to your needs."
          }
        />

        <Link
          href={`/${locale}/contact`}
          className="inline-flex rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          {isSpanish ? "Conversemos" : "Let's talk"}
        </Link>
      </Container>
    </section>
  );
}
