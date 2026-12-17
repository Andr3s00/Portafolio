import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { ProjectVisual } from "@/components/projects/project-visual";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { homeCopy, homeSelection } from "@/src/data/home/home";
import { getCategory } from "@/src/data/projects/categories";
import { getProject } from "@/src/data/projects/projects";
import { implementations } from "@/src/data/solutions/implementations";
import { solutions } from "@/src/data/solutions/solutions";

const solutionTitles = new Map(
  solutions.map((solution) => [solution.id, solution.title])
);

export function SelectedWorkSection({ locale }: { locale: Locale }) {
  const text = homeCopy.work;

  const selectedProjects = homeSelection.projectSlugs
    .map((slug) => getProject(slug))
    .filter((project): project is NonNullable<typeof project> =>
      Boolean(project)
    );

  const selectedImplementations = homeSelection.implementationIds
    .map((id) => implementations.find((item) => item.id === id))
    .filter(
      (implementation): implementation is NonNullable<typeof implementation> =>
        Boolean(implementation)
    );

  return (
    <section
      aria-labelledby="selected-work-title"
      className="border-t border-border py-24 md:py-32"
    >
      <Container>
        <SectionHeading
          id="selected-work-title"
          title={text.title[locale]}
          description={text.description[locale]}
        />

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {selectedProjects.map((project) => {
            const category = localize(
              getCategory(project.category).label,
              locale
            );
            const type = project.type
              ? localize(project.type, locale)
              : undefined;
            const contribution = project.contribution
              ? localize(project.contribution, locale)
              : undefined;

            return (
              <Link
                key={project.slug}
                href={`/${locale}/projects/${project.slug}`}
                className="group flex flex-col rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-4"
              >
                <div className="overflow-hidden rounded-2xl">
                  <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02] group-focus-visible:scale-[1.02]">
                    <ProjectVisual
                      project={project}
                      locale={locale}
                      className="aspect-[16/11] w-full"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-1 flex-col items-start gap-3">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                    <span>{category}</span>
                    {type && (
                      <>
                        <span aria-hidden="true" className="text-border">
                          /
                        </span>
                        <span>{type}</span>
                      </>
                    )}
                  </p>

                  <h3 className="text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl">
                    {project.name}
                  </h3>

                  <p className="max-w-lg text-base leading-7 text-muted-foreground">
                    {localize(project.summary, locale)}
                  </p>

                  {contribution && (
                    <div className="mt-3 w-full border-t border-border pt-4">
                      <p className="text-sm text-muted-foreground">
                        {text.contributionLabel[locale]}
                      </p>
                      <p className="mt-1.5 max-w-lg text-sm leading-6">
                        {contribution}
                      </p>
                    </div>
                  )}

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium underline-offset-4 group-hover:underline group-focus-visible:underline">
                    {text.projectLink[locale]}
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {selectedImplementations.length > 0 && (
          <div className="mt-16 border-t border-border">
            {selectedImplementations.map((implementation) => {
              const capabilityTitles = implementation.capabilities
                .map((id) => solutionTitles.get(id))
                .filter(
                  (title): title is NonNullable<typeof title> => Boolean(title)
                )
                .map((title) => localize(title, locale))
                .join(", ");

              return (
                <article
                  key={implementation.id}
                  className="grid gap-4 border-b border-border py-8 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <p className="text-sm text-muted-foreground md:col-span-2">
                    {text.implementationLabel[locale]}
                  </p>

                  <div className="md:col-span-3">
                    <h3 className="text-xl font-medium tracking-[-0.02em] md:text-2xl">
                      {implementation.name}
                    </h3>
                    {capabilityTitles && (
                      <p className="mt-2 text-sm text-muted-foreground">
                        {capabilityTitles}
                      </p>
                    )}
                  </div>

                  <p className="max-w-md text-base leading-7 text-muted-foreground md:col-span-4">
                    {localize(implementation.description, locale)}
                  </p>

                  <div className="md:col-span-3 md:justify-self-end">
                    <Link
                      href={`/${locale}/services#${implementation.id}`}
                      className="group/link inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                      {text.implementationLink[locale]}
                      <ArrowUpRightIcon
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <Link
          href={`/${locale}/projects`}
          className="group/link mt-10 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          {text.allLink[locale]}
          <ArrowUpRightIcon
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          />
        </Link>
      </Container>
    </section>
  );
}
