import Link from "next/link";
import { Container } from "@/components/shared/container";
import type { Locale } from "@/lib/i18n";

const copy = {
  es: {
    eyebrow: "Sobre mí",
    link: "Conocer mi enfoque",
  },
  en: {
    eyebrow: "About me",
    link: "Read my approach",
  },
} as const;

export function AboutSection({ locale }: { locale: Locale }) {
  return (
    <section className="border-t border-border py-24 md:py-32">
      <Container>
        <div className="grid gap-10 md:grid-cols-12">
          <p className="text-sm text-muted-foreground md:col-span-3">
            {copy[locale].eyebrow}
          </p>

          <div className="md:col-span-8 md:col-start-5">
            <p className="text-3xl font-medium leading-[1.2] tracking-[-0.025em] text-balance md:text-5xl">
              {locale === "es"
                ? "Entiendo el proceso antes de escribir código. Después diseño la arquitectura que lo sostiene."
                : "I understand the process before writing code. Then I design the architecture that supports it."}
            </p>

            <Link
              href={`/${locale}/about`}
              className="mt-10 inline-block text-sm font-medium underline-offset-4 hover:underline"
            >
              {copy[locale].link}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
