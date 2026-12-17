import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { Container } from "@/components/shared/container";
import type { Locale } from "@/lib/i18n";
import { homeCapabilities, homeCopy } from "@/src/data/home/home";

export function WhatWeDoSection({ locale }: { locale: Locale }) {
  const text = homeCopy.capabilities;

  return (
    <section
      aria-labelledby="what-we-do-title"
      className="border-t border-border py-24 md:py-32"
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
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

          <ul className="border-t border-border md:col-span-7 md:col-start-6">
            {homeCapabilities.map((item) => (
              <li
                key={item.id}
                className="grid gap-4 border-b border-border py-8 md:grid-cols-[3.5rem_1fr] md:gap-x-6 md:py-10"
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
      </Container>
    </section>
  );
}
