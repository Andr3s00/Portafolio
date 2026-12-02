"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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
import { navigation } from "@/src/data/navigation/navigation";

interface SiteHeaderProps {
  locale: Locale;
}

export function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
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
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <Container>
        <div className="flex h-18 items-center justify-between">
          <Link
            href={`/${locale}`}
            className="text-[17px] font-medium tracking-tight"
          >
            Andrés Tellez
          </Link>

          <nav
            aria-label={isSpanish ? "Principal" : "Main"}
            className="hidden items-center gap-8 md:flex"
          >
            {links.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={`/${locale}${item.href}`}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "text-sm text-foreground"
                      : "text-sm text-muted-foreground transition-colors hover:text-foreground"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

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

              <SheetContent className="gap-0 p-0" showCloseButton>
                <SheetTitle className="border-b px-6 py-5 text-base font-medium">
                  Andrés Tellez
                </SheetTitle>

                <nav
                  aria-label={isSpanish ? "Principal" : "Main"}
                  className="flex flex-col px-6 py-4"
                >
                  {links.map((item) => (
                    <SheetClose
                      key={item.href}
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
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  );
}
