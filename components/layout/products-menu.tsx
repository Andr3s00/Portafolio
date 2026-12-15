"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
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
import { megaMenuLabels, productCategories } from "@/src/data/navigation/mega-menu";
import { navigation } from "@/src/data/navigation/navigation";

interface ProductsMenuProps {
  locale: Locale;
  pathname: string;
  /** El header completo, para que el panel se alinee con el navbar. */
  anchor: React.RefObject<HTMLElement | null>;
}

const columns = Array.from({ length: 3 }, (_, index) =>
  productCategories.slice(index * 2, index * 2 + 2)
);

export function ProductsMenu({ locale, pathname, anchor }: ProductsMenuProps) {
  const isSpanish = locale === "es";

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

          <NavigationMenuContent className="w-[var(--available-width,100vw)] p-0">
            <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
              <div className="grid gap-10 py-12 md:grid-cols-3 md:gap-0">
                {columns.map((items, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex flex-col",
                      index > 0 && "md:border-l md:border-border md:pl-10",
                      index < columns.length - 1 && "md:pr-10"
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
                            className="group/category flex flex-col items-start gap-2 rounded-md p-0 hover:bg-transparent focus:bg-transparent"
                          >
                            <span className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground">
                              {category.number}
                            </span>
                            <span className="flex w-full items-center justify-between gap-3">
                              <span className="text-base font-medium tracking-[-0.01em]">
                                {category.title}
                              </span>
                              <ArrowUpRightIcon
                                aria-hidden="true"
                                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover/category:-translate-y-0.5 group-hover/category:translate-x-0.5 group-hover/category:text-foreground"
                              />
                            </span>
                            <span className="max-w-xs text-sm leading-6 text-muted-foreground">
                              {category.description}
                            </span>
                            <span className="font-mono text-[11px] leading-5 text-muted-foreground">
                              {category.tags}
                            </span>
                            <span className="mt-1 text-xs font-medium underline-offset-4 group-hover/category:underline">
                              {localize(megaMenuLabels.explore, locale)}
                            </span>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {navigation[locale].map((item) => {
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
