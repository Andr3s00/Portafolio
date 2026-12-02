import Link from "next/link";
import { SolutionList } from "@/components/solutions/solution-list";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Locale } from "@/lib/i18n";
import { solutions } from "@/src/data/solutions/solutions";

export function SolutionsSection({ locale }: { locale: Locale }) {
  const isSpanish = locale === "es";

  return (
    <section className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading
          title={isSpanish ? "Lo que puedo construir para ti" : "What I can build for you"}
          description={
            isSpanish
              ? "Soluciones a medida para negocios, desde una aplicación interna hasta un producto completo."
              : "Custom solutions for businesses, from an internal app to a full product."
          }
        />

        <SolutionList locale={locale} items={solutions.slice(0, 4)} />

        <Link
          href={`/${locale}/services`}
          className="mt-10 inline-block text-sm font-medium underline-offset-4 hover:underline"
        >
          {isSpanish ? "Ver todas las soluciones" : "View all solutions"}
        </Link>
      </Container>
    </section>
  );
}
