import type { Metadata } from "next";
import { Suspense } from "react";
import { ApproachSteps } from "@/components/solutions/approach-steps";
import { ImplementationPreview } from "@/components/solutions/implementation-preview";
import { SolutionEntry } from "@/components/solutions/solution-entry";
import { ContactBand } from "@/components/shared/contact-band";
import { Grid, GridSection } from "@/components/shared/grid";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Locale } from "@/lib/i18n";
import { approachSteps } from "@/src/data/solutions/approach";
import { implementations } from "@/src/data/solutions/implementations";
import { solutions } from "@/src/data/solutions/solutions";

type Props = {
  params: Promise<{ locale: Locale }>;
};

const copy = {
  es: {
    title: "Soluciones",
    description:
      "Soluciones de software construidas alrededor de necesidades reales de negocio. Desde aplicaciones a medida hasta integraciones de sistemas, convertimos procesos complejos en soluciones digitales prácticas.",
    metaDescription:
      "Soluciones de software de EVELCUBE: aplicaciones web a medida, sistemas de gestión, facturación electrónica, comercio electrónico, integraciones y SaaS.",
    overviewEyebrow: "Capacidades",
    overviewTitle: "Qué podemos construir",
    overviewDescription:
      "Seis áreas de ingeniería de software aplicadas a problemas concretos de negocio.",
    approachEyebrow: "Enfoque",
    approachTitle: "Cómo abordamos los problemas",
    implementationsEyebrow: "Trabajo seleccionado",
    implementationsTitle: "Implementaciones seleccionadas",
    ctaTitle: "¿Tienes un desafío que resolver?",
    ctaDescription:
      "Cuéntanos qué quieres lograr. Te ayudaremos a encontrar la mejor forma de construirlo.",
    cta: "Hablemos",
  },
  en: {
    title: "Solutions",
    description:
      "Software solutions built around real business needs. From custom applications to system integrations, we turn complex processes into practical digital solutions.",
    metaDescription:
      "EVELCUBE software solutions: custom web applications, business management systems, electronic invoicing, e-commerce, integrations, and SaaS.",
    overviewEyebrow: "Capabilities",
    overviewTitle: "What we can build",
    overviewDescription:
      "Six areas of software engineering applied to concrete business problems.",
    approachEyebrow: "Approach",
    approachTitle: "How we approach problems",
    implementationsEyebrow: "Selected work",
    implementationsTitle: "Selected implementations",
    ctaTitle: "Have a challenge to solve?",
    ctaDescription:
      "Tell us what you're trying to achieve. We'll help you find the right way to build it.",
    cta: "Let's talk",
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

export default function ServicesPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ServicesContent params={params} />
    </Suspense>
  );
}

async function ServicesContent({ params }: Props) {
  const { locale } = await params;
  const text = copy[locale];

  return (
    <>
      <GridSection>
        <Grid>
          <div className="col-span-4 pt-16 pb-12 grid-gutter md:col-span-6 md:pt-24 md:pb-16 lg:col-span-8">
            <h1 className="text-6xl font-medium leading-[0.95] tracking-[-0.045em] text-balance md:text-8xl">
              {text.title}
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">
              {text.description}
            </p>
          </div>
        </Grid>
      </GridSection>

      <GridSection>
        <Grid>
          <div className="col-span-4 pt-16 pb-10 grid-gutter md:col-span-3 md:py-20 lg:col-span-4 lg:py-24">
            <div className="md:sticky md:top-24">
              <p className="text-sm text-muted-foreground">
                {text.overviewEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl">
                {text.overviewTitle}
              </h2>
              <p className="mt-5 max-w-sm text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
                {text.overviewDescription}
              </p>
            </div>
          </div>

          <div className="col-span-4 border-t border-grid-line pb-16 grid-gutter md:col-span-5 md:border-t-0 md:border-l md:py-20 lg:col-span-8 lg:py-24">
            <ul className="border-t-0 md:border-t md:border-grid-line">
              {solutions.map((solution) => (
                <SolutionEntry
                  key={solution.id}
                  solution={solution}
                  related={implementations.filter((implementation) =>
                    implementation.capabilities.includes(solution.id)
                  )}
                  locale={locale}
                />
              ))}
            </ul>
          </div>
        </Grid>
      </GridSection>

      <GridSection>
        <Grid className="border-b border-grid-line">
          <div className="col-span-4 py-16 grid-gutter md:col-span-6 md:py-20 lg:col-span-8 lg:py-24">
            <SectionHeading
              eyebrow={text.approachEyebrow}
              title={text.approachTitle}
              className="mb-0 md:mb-0"
            />
          </div>
        </Grid>
        <ApproachSteps steps={approachSteps} locale={locale} />
      </GridSection>

      <GridSection>
        <Grid className="border-b border-grid-line">
          <div className="col-span-4 py-16 grid-gutter md:col-span-6 md:py-20 lg:col-span-8 lg:py-24">
            <SectionHeading
              eyebrow={text.implementationsEyebrow}
              title={text.implementationsTitle}
              className="mb-0 md:mb-0"
            />
          </div>
        </Grid>

        {implementations.map((implementation, index) => (
          <ImplementationPreview
            key={implementation.id}
            implementation={implementation}
            locale={locale}
            index={index}
          />
        ))}
      </GridSection>

      <ContactBand
        locale={locale}
        title={text.ctaTitle}
        description={text.ctaDescription}
        cta={text.cta}
      />
    </>
  );
}
