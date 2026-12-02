
import { Suspense } from "react";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { ContactBand } from "@/components/shared/contact-band";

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
      <ProjectsSection locale={locale} />
      <SolutionsSection locale={locale} />
      <AboutSection locale={locale} />
      <ContactBand locale={locale} />
    </>
  );
}
