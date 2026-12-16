import Link from "next/link";
import type { Locale } from "@/lib/i18n";

const copy = {
  es: {
    title: "¿Tienes un problema que el software podría resolver?",
    cta: "Escríbeme",
  },
  en: {
    title: "Do you have a problem software could solve?",
    cta: "Get in touch",
  },
} as const;

interface ContactBandProps {
  locale: Locale;
  title?: string;
  description?: string;
  cta?: string;
}

export function ContactBand({
  locale,
  title,
  description,
  cta,
}: ContactBandProps) {
  return (
    <section className="px-6 pb-24 md:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-8 rounded-3xl bg-primary px-8 py-14 text-primary-foreground md:flex-row md:items-center md:px-14 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-balance md:text-5xl">
            {title ?? copy[locale].title}
          </h2>
          {description && (
            <p className="mt-4 text-base leading-7 text-primary-foreground/75 md:text-lg">
              {description}
            </p>
          )}
        </div>

        <Link
          href={`/${locale}/contact`}
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-background px-7 text-base font-medium text-foreground transition-colors outline-none select-none hover:bg-background/90 focus-visible:ring-3 focus-visible:ring-background/50"
        >
          {cta ?? copy[locale].cta}
        </Link>
      </div>
    </section>
  );
}
