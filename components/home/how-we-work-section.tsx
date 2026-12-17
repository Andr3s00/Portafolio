import { ApproachSteps } from "@/components/solutions/approach-steps";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Locale } from "@/lib/i18n";
import { homeCopy, homePrinciples } from "@/src/data/home/home";

export function HowWeWorkSection({ locale }: { locale: Locale }) {
  const text = homeCopy.principles;

  return (
    <section
      aria-labelledby="how-we-work-title"
      className="border-t border-border py-24 md:py-32"
    >
      <Container>
        <SectionHeading
          id="how-we-work-title"
          title={text.title[locale]}
        />

        <ApproachSteps steps={homePrinciples} locale={locale} />

        <div className="mt-12 border-t border-border pt-6">
          <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground">
            {text.brandPhrase}
          </p>
        </div>
      </Container>
    </section>
  );
}
