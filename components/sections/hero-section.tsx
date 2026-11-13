
import Link from "next/link";
import { Container } from "@/components/shared/container";

interface HeroSectionProps {
  locale: "es" | "en";
}

export function HeroSection({ locale }: HeroSectionProps) {
  const isSpanish = locale === "es";

  return (
    <section className="py-24 md:py-36">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-[1.4fr_0.6fr]">
          <div>
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {isSpanish
                ? "System Engineer & Developer"
                : "System Engineer & Developer"}
            </p>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl">
              {isSpanish
                ? "Construyo software para resolver problemas reales."
                : "I build software to solve real problems."}
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
              {isSpanish
                ? "Transformo ideas y necesidades en soluciones digitales mediante ingeniería, arquitectura y desarrollo de software."
                : "I turn ideas and needs into digital solutions through engineering, architecture and software development."}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={`/${locale}/projects`}
                className="rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {isSpanish ? "Explorar proyectos" : "Explore projects"}
              </Link>

              <Link
                href={`/${locale}/contact`}
                className="rounded-md border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted"
              >
                {isSpanish ? "Hablemos" : "Let's talk"}
              </Link>
            </div>
          </div>

          <div className="flex aspect-[4/5] items-center justify-center rounded-lg border bg-muted">
            <span className="text-sm text-muted-foreground">
              {isSpanish
                ? "Fotografía profesional"
                : "Professional portrait"}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}