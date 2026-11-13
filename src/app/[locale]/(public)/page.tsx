
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { JournalSection } from "@/components/sections/journal-section";
import { ServicesSection } from "@/components/sections/services-section";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: "es" | "en" }>;
}) {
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
