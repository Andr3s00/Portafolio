"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ProductsMenu } from "@/components/layout/products-menu";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { megaMenuLabels, productCategories } from "@/src/data/navigation/mega-menu";
import { navigation } from "@/src/data/navigation/navigation";

interface SiteHeaderProps {
  locale: Locale;
}

export function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const isSpanish = locale === "es";
  const links = navigation[locale];
  const otherLocale = isSpanish ? "en" : "es";
  const localeSwitchHref = pathname.replace(
    new RegExp(`^/${locale}(?=/|$)`),
    `/${otherLocale}`
  );

  function isActive(href: string) {
    return pathname.startsWith(`/${locale}${href}`);
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-border bg-background"
    >
      <Container>
        <div className="flex h-18 items-center justify-between gap-6">
          <Link
            href={`/${locale}`}
            className="text-[17px] font-medium tracking-tight"
          >
            EVELCUBE
          </Link>

          <div className="hidden flex-1 md:flex">
            <ProductsMenu locale={locale} pathname={pathname} anchor={headerRef} />
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={localeSwitchHref}
              hrefLang={otherLocale}
              aria-label={isSpanish ? "Switch to English" : "Cambiar a español"}
              className="rounded-md px-2 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {isSpanish ? "EN" : "ES"}
            </Link>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="default"
                    className="h-9 rounded-full px-4 md:hidden"
                  />
                }
              >
                {isSpanish ? "Menú" : "Menu"}
              </SheetTrigger>

              <SheetContent className="gap-0 overflow-y-auto p-0" showCloseButton>
                <SheetTitle className="border-b px-6 py-5 text-base font-medium">
                  EVELCUBE
                </SheetTitle>

                <nav
                  aria-label={isSpanish ? "Principal" : "Main"}
                  className="flex flex-col px-6 py-4"
                >
                  {links.map((item) => (
                    <SheetClose
                      key={item.href}
                      nativeButton={false}
                      render={
                        <Link
                          href={`/${locale}${item.href}`}
                          aria-current={isActive(item.href) ? "page" : undefined}
                        />
                      }
                      className="border-b py-4 text-2xl font-medium tracking-tight last:border-b-0"
                    >
                      {item.label}
                    </SheetClose>
                  ))}
                </nav>

                <div className="border-t px-6 py-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
                    {localize(megaMenuLabels.products, locale)}
                  </p>
                  <div className="mt-3 flex flex-col">
                    {productCategories.map((category) => (
                      <SheetClose
                        key={category.id}
                        nativeButton={false}
                        render={
                          <Link href={`/${locale}${category.href}`} />
                        }
                        className="border-b py-3 text-sm underline-offset-4 last:border-b-0 hover:underline"
                      >
                        {category.number}. {category.title}
                      </SheetClose>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  );
}
