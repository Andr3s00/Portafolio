
import { Suspense } from "react";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { JournalSection } from "@/components/sections/journal-section";
import { ServicesSection } from "@/components/sections/services-section";

type Props = {
  params: Promise<{ locale: "es" | "en" }>;
};

export default function HomePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <HomeContent params={params} />
    </Suspense>
  );
}

async function HomeContent({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <HeroSection locale={locale} />
      <AboutSection locale={locale} />
      <ProjectsSection locale={locale} />
      <JournalSection locale={locale} />
      <ServicesSection locale={locale} />
    </>
  );
}
