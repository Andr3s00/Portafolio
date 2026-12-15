import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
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

export function ContactBand({ locale }: { locale: Locale }) {
  return (
    <section className="px-6 pb-24 md:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-8 rounded-3xl bg-primary px-8 py-14 text-primary-foreground md:flex-row md:items-center md:px-14 md:py-20">
        <h2 className="max-w-2xl text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-balance md:text-5xl">
          {copy[locale].title}
        </h2>

        <Link
          href={`/${locale}/contact`}
          className={buttonVariants({
            className:
              "h-12 rounded-full bg-background px-7 text-base text-foreground hover:bg-background/90",
          })}
        >
          {copy[locale].cta}
        </Link>
      </div>
    </section>
  );
}
