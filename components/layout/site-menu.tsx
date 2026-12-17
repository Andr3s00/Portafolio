"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { ProjectVisual } from "@/components/projects/project-visual";
import { GridFrame } from "@/components/shared/grid";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { cn } from "@/lib/utils";
import {
  megaMenuHeadings,
  megaMenuLabels,
  productCategories,
  projectMenuCategories,
} from "@/src/data/navigation/mega-menu";
import { navigation } from "@/src/data/navigation/navigation";
import { getCategory } from "@/src/data/projects/categories";
import { projects } from "@/src/data/projects/projects";
import { solutions } from "@/src/data/solutions/solutions";

interface SiteMenuProps {
  locale: Locale;
  pathname: string;
  /** El header completo, para que el panel se alinee con el navbar. */
  anchor: React.RefObject<HTMLElement | null>;
}

const productColumns = Array.from({ length: 3 }, (_, index) =>
  productCategories.slice(index * 2, index * 2 + 2)
);

const featuredProjects = projects.filter((project) => project.featured);

// Estas rutas ya tienen su propio mega menú: no se repiten como enlaces simples.
const menuHrefs = new Set(["/projects", "/services"]);

const arrowClassName =
  "size-4 shrink-0 text-muted-foreground transition-transform group-hover/menu-item:-translate-y-0.5 group-hover/menu-item:translate-x-0.5 group-hover/menu-item:text-foreground";

export function SiteMenu({ locale, pathname, anchor }: SiteMenuProps) {
  const isSpanish = locale === "es";
  const links = navigation[locale].filter((item) => !menuHrefs.has(item.href));

  function navLabel(href: string) {
    return navigation[locale].find((item) => item.href === href)?.label ?? href;
  }

  return (
    <NavigationMenu
      aria-label={isSpanish ? "Principal" : "Main"}
      className="w-full max-w-none justify-start"
      delay={100}
      closeDelay={150}
      align="center"
      positionerProps={{
        anchor,
        sideOffset: 0,
        collisionPadding: 0,
        collisionAvoidance: { side: "none", align: "none" },
      }}
      popupProps={{
        className:
          "rounded-none border-b border-border bg-background text-foreground shadow-none ring-0 data-starting-style:scale-100 data-ending-style:scale-100",
      }}
    >
      <NavigationMenuList className="justify-start gap-1">
        <NavigationMenuItem>
          <NavigationMenuTrigger>
            {localize(megaMenuLabels.products, locale)}
          </NavigationMenuTrigger>
          <ProductsPanel locale={locale} />
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>{navLabel("/projects")}</NavigationMenuTrigger>
          <ProjectsPanel locale={locale} />
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>{navLabel("/services")}</NavigationMenuTrigger>
          <SolutionsPanel locale={locale} />
        </NavigationMenuItem>

        {links.map((item) => {
          const active = pathname.startsWith(`/${locale}${item.href}`);

          return (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuLink
                render={<Link href={`/${locale}${item.href}`} />}
                className={cn(
                  navigationMenuTriggerStyle(),
                  active ? "text-foreground" : "text-muted-foreground"
                )}
                active={active}
                closeOnClick
              >
                {item.label}
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function MenuHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="py-10">
      <p className="text-2xl font-medium tracking-[-0.02em]">{title}</p>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

// Products: cuadrícula de seis categorías numeradas, dos por columna.
function ProductsPanel({ locale }: { locale: Locale }) {
  return (
    <NavigationMenuContent className="w-[var(--available-width,100vw)] p-0">
      <GridFrame bordered={false} frameClassName="grid-gutter">
        <div className="grid gap-10 py-12 md:grid-cols-3 md:gap-0">
          {productColumns.map((items, index) => (
            <div
              key={index}
              className={cn(
                "flex flex-col",
                index > 0 && "md:border-l md:border-border md:pl-10",
                index < productColumns.length - 1 && "md:pr-10"
              )}
            >
              <ul className="flex flex-col">
                {items.map((category) => (
                  <li
                    key={category.id}
                    className="border-t border-border py-7 first:border-t-0 first:pt-0 last:pb-0"
                  >
                    <NavigationMenuLink
                      render={<Link href={`/${locale}${category.href}`} />}
                      closeOnClick
                      className="group/menu-item flex flex-col items-start gap-2 rounded-md p-0 hover:bg-transparent focus:bg-transparent"
                    >
                      <span className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground">
                        {category.number}
                      </span>
                      <span className="flex w-full items-center justify-between gap-3">
                        <span className="text-base font-medium tracking-[-0.01em]">
                          {localize(category.title, locale)}
                        </span>
                        <ArrowUpRightIcon
                          aria-hidden="true"
                          className={arrowClassName}
                        />
                      </span>
                      <span className="max-w-xs text-sm leading-6 text-muted-foreground">
                        {localize(category.description, locale)}
                      </span>
                      <span className="font-mono text-[11px] leading-5 text-muted-foreground">
                        {localize(category.tags, locale)}
                      </span>
                      <span className="mt-1 text-xs font-medium underline-offset-4 group-hover/menu-item:underline">
                        {localize(megaMenuLabels.explore, locale)}
                      </span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </GridFrame>
    </NavigationMenuContent>
  );
}

// Projects: clases de trabajo a la izquierda y proyectos destacados a la derecha.
function ProjectsPanel({ locale }: { locale: Locale }) {
  const heading = megaMenuHeadings.projects;

  return (
    <NavigationMenuContent className="w-[var(--available-width,100vw)] p-0">
      <GridFrame bordered={false} frameClassName="grid-gutter">
        <MenuHeading
          title={localize(heading.title, locale)}
          description={localize(heading.description, locale)}
        />

        <div className="grid gap-10 border-t border-border py-10 md:grid-cols-12 md:gap-0">
          <div className="md:col-span-5">
            <ul className="flex flex-col">
              {projectMenuCategories.map((category) => (
                <li
                  key={category.id}
                  className="border-t border-border py-6 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <NavigationMenuLink
                    render={<Link href={`/${locale}${category.href}`} />}
                    closeOnClick
                    className="group/menu-item flex flex-col items-start gap-2 rounded-md p-0 hover:bg-transparent focus:bg-transparent"
                  >
                    <span className="flex w-full items-center justify-between gap-3">
                      <span className="text-base font-medium tracking-[-0.01em]">
                        {localize(category.title, locale)}
                      </span>
                      <ArrowUpRightIcon
                        aria-hidden="true"
                        className={arrowClassName}
                      />
                    </span>
                    <span className="max-w-xs text-sm leading-6 text-muted-foreground">
                      {localize(category.description, locale)}
                    </span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-7 md:border-l md:border-border md:pl-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {localize(megaMenuLabels.featuredProjects, locale)}
            </p>

            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {featuredProjects.map((project) => (
                <NavigationMenuLink
                  key={project.slug}
                  render={
                    <Link href={`/${locale}/projects/${project.slug}`} />
                  }
                  closeOnClick
                  className="group/menu-item flex flex-col items-start gap-3 rounded-md p-0 hover:bg-transparent focus:bg-transparent"
                >
                  <ProjectVisual
                    project={project}
                    locale={locale}
                    className="aspect-[4/3] w-full"
                  />
                  <span className="flex w-full items-start justify-between gap-3">
                    <span className="flex flex-col gap-1">
                      <span className="text-xs text-muted-foreground">
                        {localize(getCategory(project.category).label, locale)}
                      </span>
                      <span className="text-base font-medium tracking-[-0.01em]">
                        {project.name}
                      </span>
                    </span>
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className={arrowClassName}
                    />
                  </span>
                  <span className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                    {localize(project.summary, locale)}
                  </span>
                </NavigationMenuLink>
              ))}
            </div>
          </div>
        </div>
      </GridFrame>
    </NavigationMenuContent>
  );
}

// Solutions: seis capacidades en una cuadrícula de tres columnas con descripciones.
function SolutionsPanel({ locale }: { locale: Locale }) {
  const heading = megaMenuHeadings.solutions;

  return (
    <NavigationMenuContent className="w-[var(--available-width,100vw)] p-0">
      <GridFrame bordered={false} frameClassName="grid-gutter">
        <MenuHeading
          title={localize(heading.title, locale)}
          description={localize(heading.description, locale)}
        />

        <div className="border-t border-border py-10">
          <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {solutions.map((solution) => (
              <li key={solution.id} className="bg-background">
                <NavigationMenuLink
                  render={
                    <Link href={`/${locale}/services#${solution.id}`} />
                  }
                  closeOnClick
                  className="group/menu-item flex h-full flex-col items-start gap-3 rounded-none p-6 hover:bg-muted/40 focus:bg-muted/40"
                >
                  <span className="flex w-full items-start justify-between gap-3">
                    <span className="text-base font-medium tracking-[-0.01em]">
                      {localize(solution.title, locale)}
                    </span>
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className={arrowClassName}
                    />
                  </span>
                  <span className="text-sm leading-6 text-muted-foreground">
                    {localize(solution.description, locale)}
                  </span>
                  <span className="mt-auto pt-2 text-xs font-medium underline-offset-4 group-hover/menu-item:underline">
                    {localize(megaMenuLabels.explore, locale)}
                  </span>
                </NavigationMenuLink>
              </li>
            ))}
          </ul>
        </div>
      </GridFrame>
    </NavigationMenuContent>
  );
}
