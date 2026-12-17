"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { CheckIcon, GlobeIcon, MenuIcon } from "lucide-react";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SiteMenu } from "@/components/layout/site-menu";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Grid, GridFrame } from "@/components/shared/grid";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { locales, type Locale } from "@/lib/i18n";

interface SiteHeaderProps {
  locale: Locale;
}

const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
};

export function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const isSpanish = locale === "es";

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-grid-line bg-background"
    >
      <GridFrame bordered={false}>
        <Grid>
          <div className="col-span-4 flex h-14 items-center justify-between gap-6 grid-gutter md:col-span-8 lg:col-span-12">
            <Link href={`/${locale}`} className="flex items-center">
              <BrandLogo alt="EVELCUBE" priority className="h-9 w-auto" />
            </Link>

            <div className="hidden flex-1 md:flex">
              <SiteMenu locale={locale} pathname={pathname} anchor={headerRef} />
            </div>

            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={
                        isSpanish ? "Cambiar idioma" : "Change language"
                      }
                    />
                  }
                >
                  <GlobeIcon aria-hidden="true" className="size-5.0" />
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={6}
                  className="min-w-40"
                >
                  {locales.map((option) => {
                    const active = option === locale;
                    const href = active
                      ? pathname
                      : pathname.replace(
                          new RegExp(`^/${locale}(?=/|$)`),
                          `/${option}`
                        );

                    return (
                      <DropdownMenuItem
                        key={option}
                        render={<Link href={href} hrefLang={option} />}
                        aria-current={active ? "true" : undefined}
                        className="gap-2 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground"
                      >
                        <span className="font-mono text-[11px] tracking-[0.08em] text-muted-foreground">
                          {option.toUpperCase()}
                        </span>
                        <span
                          lang={option}
                          className={active ? "font-medium" : undefined}
                        >
                          {localeNames[option]}
                        </span>
                        {active && (
                          <CheckIcon
                            aria-hidden="true"
                            className="ml-auto size-3.5"
                          />
                        )}
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>

              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-lg"
                      aria-label={isSpanish ? "Abrir menú" : "Open menu"}
                      className="md:hidden"
                    />
                  }
                >
                  <MenuIcon aria-hidden="true" className="size-5" />
                </SheetTrigger>

                <SheetContent
                  className="gap-0 overflow-hidden p-0 data-[side=right]:w-[88vw] data-[side=right]:max-w-sm"
                  showCloseButton
                  closeLabel={isSpanish ? "Cerrar menú" : "Close menu"}
                >
                  <SheetTitle className="flex items-center border-b border-grid-line px-6 py-4">
                    <BrandLogo alt="EVELCUBE" className="h-8 w-auto" />
                  </SheetTitle>

                  <div className="flex-1 overflow-y-auto py-2">
                    <MobileMenu
                      locale={locale}
                      pathname={pathname}
                      onNavigate={() => setMenuOpen(false)}
                    />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </Grid>
      </GridFrame>
    </header>
  );
}
