import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { Grid, GridSection } from "@/components/shared/grid";
import type { Locale } from "@/lib/i18n";
import { homeCapabilities, homeCopy } from "@/src/data/home/home";

export function WhatWeDoSection({ locale }: { locale: Locale }) {
  const text = homeCopy.capabilities;

  return (
    <GridSection aria-labelledby="what-we-do-title">
      <Grid>
        <div className="col-span-4 pt-16 pb-10 grid-gutter md:col-span-3 md:py-24 lg:col-span-4 lg:py-28">
          <div className="md:sticky md:top-24">
            <h2
              id="what-we-do-title"
              className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl"
            >
              {text.title[locale]}
            </h2>
            <p className="mt-5 max-w-sm text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              {text.description[locale]}
            </p>
          </div>
        </div>

        <div className="col-span-4 border-t border-grid-line pb-16 grid-gutter md:col-span-5 md:border-t-0 md:border-l md:py-24 lg:col-span-8 lg:py-28">
          <ul className="border-t-0 md:border-t md:border-grid-line">
            {homeCapabilities.map((item) => (
              <li
                key={item.id}
                className="grid gap-4 border-b border-grid-line py-8 md:grid-cols-[3.5rem_1fr] md:gap-x-6 md:py-10"
              >
                <span className="pt-1 font-mono text-[11px] tracking-[0.12em] text-muted-foreground md:pt-1.5">
                  {item.number}
                </span>

                <div className="flex flex-col items-start gap-3">
                  <h3 className="text-2xl font-medium leading-tight tracking-[-0.025em] md:text-3xl">
                    {item.title[locale]}
                  </h3>
                  <p className="max-w-lg text-base leading-7 text-muted-foreground">
                    {item.description[locale]}
                  </p>
                  <Link
                    href={`/${locale}${item.href}`}
                    className="group/link mt-1 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    {item.linkLabel[locale]}
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                    />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Grid>
    </GridSection>
  );
}
