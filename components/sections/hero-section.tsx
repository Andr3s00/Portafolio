import Link from "next/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import { Entrance } from "@/components/shared/entrance";
import { Container } from "@/components/shared/container";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n";
import { getProject, getStack } from "@/src/data/projects/projects";
import { profile } from "@/src/data/profile/profile";

const copy = {
  es: {
    title: "De una idea a algo real.",
    description:
      "Aplicaciones web, SaaS, sistemas empresariales e integraciones. Diseño la arquitectura, desarrollo cada pieza y la dejo funcionando en producción.",
    primary: "Ver proyectos",
    secondary: "Solicitar un desarrollo",
    stack: "Stack",
  },
  en: {
    title: "From an idea to something real.",
    description:
      "Web applications, SaaS, business systems and integrations. I design the architecture, build every piece and keep it running in production.",
    primary: "View projects",
    secondary: "Request a project",
    stack: "Stack",
  },
} as const;

export function HeroSection({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const featured = getProject("poliedro-billing");

  return (
    <section className="pt-16 pb-24 md:pt-24 md:pb-32">
      <Container>
        <div className="grid items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <Entrance>
              <p className="text-sm text-muted-foreground">
                {profile.role[locale]}
              </p>
            </Entrance>

            <Entrance delay={0.06}>
              <h1 className="mt-6 text-[clamp(3rem,7.5vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.045em] text-balance">
                {text.title}
              </h1>
            </Entrance>

            <Entrance delay={0.14}>
              <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">
                {text.description}
              </p>
            </Entrance>

            <Entrance delay={0.2}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href={`/${locale}/projects`}
                  className={buttonVariants({
                    className:
                      "h-12 rounded-full bg-foreground px-7 text-base text-background hover:bg-foreground/90",
                  })}
                >
                  {text.primary}
                </Link>
                <Link
                  href={`/${locale}/contact`}
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "h-12 rounded-full border-foreground/20 bg-transparent px-7 text-base hover:bg-foreground hover:text-background",
                  })}
                >
                  {text.secondary}
                </Link>
              </div>
            </Entrance>
          </div>

          {featured && (
            <Entrance delay={0.28} className="md:col-span-5">
              <ProjectVisual
                project={featured}
                locale={locale}
                className="aspect-[4/5]"
              />
            </Entrance>
          )}
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-border pt-8 md:flex-row md:items-baseline md:gap-8">
          <p className="text-sm text-muted-foreground md:w-24 md:shrink-0">
            {text.stack}
          </p>
          <p className="font-mono text-sm leading-7 text-foreground/80">
            {getStack().join(" · ")}
          </p>
        </div>
      </Container>
    </section>
  );
}
