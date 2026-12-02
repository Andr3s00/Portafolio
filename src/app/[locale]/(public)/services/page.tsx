
import type { Metadata } from "next";
import { Suspense } from "react";
import { SolutionList } from "@/components/solutions/solution-list";
import { ContactBand } from "@/components/shared/contact-band";
import { Container } from "@/components/shared/container";
import type { Locale } from "@/lib/i18n";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isSpanish = locale === "es";

  return {
    title: isSpanish ? "Soluciones" : "Solutions",
    description: isSpanish
      ? "Soluciones de software a medida: aplicaciones web, sistemas empresariales, facturación, tiendas online e integraciones."
      : "Custom software solutions: web applications, business systems, invoicing, online stores and integrations.",
  };
}

export default function ServicesPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ServicesContent params={params} />
    </Suspense>
  );
}

async function ServicesContent({ params }: Props) {
  const { locale } = await params;
  const isSpanish = locale === "es";

  return (
    <>
      <section className="pt-16 pb-16 md:pt-24 md:pb-20">
        <Container>
          <h1 className="text-6xl font-medium leading-[0.95] tracking-[-0.045em] md:text-8xl">
            {isSpanish ? "Soluciones" : "Solutions"}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">
            {isSpanish
              ? "Lo que puedo desarrollar para tu negocio. Cada solución parte de un caso real y se construye sobre proyectos ya entregados."
              : "What I can build for your business. Every solution starts from a real case and builds on projects already delivered."}
          </p>
        </Container>
      </section>

      <section className="pb-32">
        <Container>
          <SolutionList locale={locale} />
        </Container>
      </section>

      <ContactBand locale={locale} />
    </>
  );
}
