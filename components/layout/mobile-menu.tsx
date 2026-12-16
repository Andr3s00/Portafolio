"use client";

import Link from "next/link";
import { Accordion } from "@base-ui/react/accordion";
import { ArrowUpRightIcon, ChevronDownIcon } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { cn } from "@/lib/utils";
import {
  megaMenuLabels,
  productCategories,
  projectMenuCategories,
} from "@/src/data/navigation/mega-menu";
import { navigation } from "@/src/data/navigation/navigation";
import { solutions } from "@/src/data/solutions/solutions";

interface MobileMenuProps {
  locale: Locale;
  pathname: string;
  onNavigate: () => void;
}

const arrowClassName =
  "size-4 shrink-0 text-muted-foreground transition-transform group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-foreground";

const triggerClassName =
  "group flex w-full items-center justify-between gap-3 rounded-sm py-4 text-left text-2xl font-medium tracking-tight text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50";

const panelClassName =
  "overflow-hidden pb-4 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0";

const listClassName =
  "ml-1 flex flex-col border-l border-border pl-4";

const itemClassName =
  "group/item flex items-center justify-between gap-3 py-2.5 text-[15px] tracking-[-0.01em] text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none";

export function MobileMenu({ locale, pathname, onNavigate }: MobileMenuProps) {
  const isSpanish = locale === "es";
  const links = navigation[locale];
  const aboutHref = `/${locale}/about`;
  const contactHref = `/${locale}/contact`;
  const aboutLabel = links.find((item) => item.href === "/about")?.label;
  const contactLabel = links.find((item) => item.href === "/contact")?.label;

  const isSectionActive = (href: string) =>
    pathname.startsWith(`/${locale}${href}`);
  const isActive = (href: string) => pathname === `/${locale}${href}`;

  return (
    <div className="flex flex-col px-6">
      <Accordion.Root multiple className="flex flex-col">
        <Accordion.Item value="products" className="border-b border-border">
          <Accordion.Header className="m-0">
            <Accordion.Trigger className={triggerClassName}>
              {localize(megaMenuLabels.products, locale)}
              <ChevronDownIcon
                aria-hidden="true"
                className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className={panelClassName}>
            <ul className={listClassName}>
              {productCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/${locale}${category.href}`}
                    onClick={onNavigate}
                    className={itemClassName}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground">
                        {category.number}
                      </span>
                      <span>{localize(category.title, locale)}</span>
                    </span>
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className={arrowClassName}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="projects" className="border-b border-border">
          <Accordion.Header className="m-0">
            <Accordion.Trigger className={triggerClassName}>
              <span className="flex items-center gap-3">
                {links.find((item) => item.href === "/projects")?.label}
                {isSectionActive("/projects") && (
                  <span className="size-1.5 rounded-full bg-foreground" />
                )}
              </span>
              <ChevronDownIcon
                aria-hidden="true"
                className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className={panelClassName}>
            <div className={listClassName}>
              <Link
                href={`/${locale}/projects`}
                onClick={onNavigate}
                className={cn(
                  itemClassName,
                  "font-medium text-foreground"
                )}
              >
                {isSpanish ? "Ver todos los proyectos" : "View all projects"}
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className={arrowClassName}
                />
              </Link>
              <ul className="mt-1 flex flex-col border-t border-border/60">
                {projectMenuCategories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/${locale}${category.href}`}
                      onClick={onNavigate}
                      className={itemClassName}
                    >
                      <span className="flex flex-col gap-0.5">
                        <span>{localize(category.title, locale)}</span>
                        <span className="text-xs leading-5 text-muted-foreground">
                          {localize(category.description, locale)}
                        </span>
                      </span>
                      <ArrowUpRightIcon
                        aria-hidden="true"
                        className={arrowClassName}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="solutions" className="border-b border-border">
          <Accordion.Header className="m-0">
            <Accordion.Trigger className={triggerClassName}>
              <span className="flex items-center gap-3">
                {links.find((item) => item.href === "/services")?.label}
                {isSectionActive("/services") && (
                  <span className="size-1.5 rounded-full bg-foreground" />
                )}
              </span>
              <ChevronDownIcon
                aria-hidden="true"
                className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className={panelClassName}>
            <ul className={listClassName}>
              {solutions.map((solution) => (
                <li key={solution.id}>
                  <Link
                    href={`/${locale}/services#${solution.id}`}
                    onClick={onNavigate}
                    className={itemClassName}
                  >
                    <span>{localize(solution.title, locale)}</span>
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className={arrowClassName}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>

      <nav aria-label={isSpanish ? "Enlaces secundarios" : "Secondary links"}>
        <ul className="flex flex-col">
          {[
            { href: aboutHref, label: aboutLabel },
            { href: contactHref, label: contactLabel },
          ].map((item) => {
            const active = isActive(item.href.replace(`/${locale}`, ""));

            return (
              <li key={item.href} className="border-b border-border last:border-b-0">
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className="flex items-center justify-between gap-3 rounded-sm py-4 text-2xl font-medium tracking-tight text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  {item.label}
                  {active && (
                    <span className="size-1.5 rounded-full bg-foreground" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
