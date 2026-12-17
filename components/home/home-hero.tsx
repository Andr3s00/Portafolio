import Link from "next/link";
import { Grid, GridFrame } from "@/components/shared/grid";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n";
import { homeCopy } from "@/src/data/home/home";

export function HomeHero({ locale }: { locale: Locale }) {
  const text = homeCopy.hero;

  return (
    <section
      aria-labelledby="home-hero-title"
      className="border-b border-grid-line"
    >
      <GridFrame>
        <Grid>
          <div className="col-span-4 flex min-h-[calc(100svh-3.5rem)] flex-col items-center justify-center py-16 text-center grid-gutter md:col-span-6 md:col-start-2 md:border-x md:border-grid-line md:py-20 lg:col-span-8 lg:col-start-3">
            <p className="text-sm text-muted-foreground">
              {text.eyebrow[locale]}
            </p>

            <h1
              id="home-hero-title"
              className="mt-6 text-[clamp(3rem,7.5vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.045em] text-balance"
            >
              {text.title[locale]}
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">
              {text.supporting[locale]}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              {text.description[locale]}
            </p>

            <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href={`/${locale}/contact`}
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "h-12 w-full rounded-full border-border bg-background px-7 text-base text-foreground hover:bg-muted sm:w-auto",
                })}
              >
                {text.primaryCta[locale]}
              </Link>
              <Link
                href={`/${locale}/estimate`}
                className={buttonVariants({
                  className:
                    "h-12 w-full rounded-full bg-foreground px-7 text-base text-background hover:bg-foreground/90 sm:w-auto",
                })}
              >
                {text.secondaryCta[locale]}
              </Link>
            </div>
          </div>
        </Grid>
      </GridFrame>
    </section>
  );
}
