import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsExplorer } from "@/components/products/products-explorer";
import { ContactBand } from "@/components/shared/contact-band";
import { Container } from "@/components/shared/container";
import type { Locale } from "@/lib/i18n";
import { products } from "@/src/data/products/products";

type Props = {
  params: Promise<{ locale: Locale }>;
};

const copy = {
  es: {
    title: "Productos",
    description:
      "Productos de software diseñados para resolver problemas reales. Construidos con ingeniería, refinados con la experiencia y desarrollados para evolucionar.",
    metaDescription:
      "Productos de software de EVELCUBE: herramientas con propósito propio, construidas para resolver problemas reales y evolucionar.",
    ctaTitle: "¿Tienes una idea para un producto?",
    ctaDescription: "Convirtámosla en algo real.",
    cta: "Hablemos",
  },
  en: {
    title: "Products",
    description:
      "Software products designed to solve real problems. Built with engineering, refined through experience, and developed to evolve.",
    metaDescription:
      "EVELCUBE software products: purposeful tools built to solve real problems and evolve.",
    ctaTitle: "Have an idea for a product?",
    ctaDescription: "Let's turn it into something real.",
    cta: "Get in touch",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const text = copy[locale];

  return {
    title: text.title,
    description: text.metaDescription,
  };
}

export default function ProductsPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProductsContent params={params} />
    </Suspense>
  );
}

async function ProductsContent({ params }: Props) {
  const { locale } = await params;
  const text = copy[locale];

  return (
    <>
      <section className="pt-16 pb-16 md:pt-24 md:pb-20">
        <Container>
          <h1 className="text-6xl font-medium leading-[0.95] tracking-[-0.045em] md:text-8xl">
            {text.title}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">
            {text.description}
          </p>
        </Container>
      </section>

      <section className="pb-32">
        <Container>
          <ProductsExplorer products={products} locale={locale} />
        </Container>
      </section>

      <ContactBand
        locale={locale}
        title={text.ctaTitle}
        description={text.ctaDescription}
        cta={text.cta}
      />
    </>
  );
}
