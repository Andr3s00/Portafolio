import { ApproachSteps } from "@/components/solutions/approach-steps";
import { Grid, GridSection } from "@/components/shared/grid";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Locale } from "@/lib/i18n";
import { homeCopy, homePrinciples } from "@/src/data/home/home";

export function HowWeWorkSection({ locale }: { locale: Locale }) {
  const text = homeCopy.principles;

  return (
    <GridSection aria-labelledby="how-we-work-title">
      <Grid className="border-b border-grid-line">
        <div className="col-span-4 py-16 grid-gutter md:col-span-6 md:py-20 lg:col-span-8 lg:py-24">
          <SectionHeading
            id="how-we-work-title"
            title={text.title[locale]}
            className="mb-0 md:mb-0"
          />
        </div>
      </Grid>

      <ApproachSteps steps={homePrinciples} locale={locale} />

      <Grid className="border-t border-grid-line">
        <div className="col-span-4 py-6 grid-gutter md:col-span-8 lg:col-span-12">
          <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground">
            {text.brandPhrase}
          </p>
        </div>
      </Grid>
    </GridSection>
  );
}
