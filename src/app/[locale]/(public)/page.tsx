import type { Metadata } from "next";
import { Suspense } from "react";
import { HomeHero } from "@/components/home/home-hero";
import { HowWeWorkSection } from "@/components/home/how-we-work-section";
import { OurProductsSection } from "@/components/home/our-products-section";
import { SelectedWorkSection } from "@/components/home/selected-work-section";
import { WhatWeDoSection } from "@/components/home/what-we-do-section";
import { ContactBand } from "@/components/shared/contact-band";
import type { Locale } from "@/lib/i18n";
import { homeCopy } from "@/src/data/home/home";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: homeCopy.meta.title[locale],
    description: homeCopy.meta.description[locale],
  };
}

export default function HomePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <HomeContent params={params} />
    </Suspense>
  );
}

async function HomeContent({ params }: Props) {
  const { locale } = await params;
  const cta = homeCopy.finalCta;

  return (
    <>
      <HomeHero locale={locale} />
      <WhatWeDoSection locale={locale} />
      <SelectedWorkSection locale={locale} />
      <OurProductsSection locale={locale} />
      <HowWeWorkSection locale={locale} />
      <ContactBand
        locale={locale}
        title={cta.title[locale]}
        description={cta.description[locale]}
        cta={cta.cta[locale]}
      />
    </>
  );
}
