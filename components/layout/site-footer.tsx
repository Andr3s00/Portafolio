import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Grid, GridFrame } from "@/components/shared/grid";
import type { Locale } from "@/lib/i18n";
import { navigation } from "@/src/data/navigation/navigation";
import { profile } from "@/src/data/profile/profile";

interface SiteFooterProps {
  locale: Locale;
}

// Con Cache Components, leer la fecha durante el render bloquea el prerender.
// La cacheamos para que el año se calcule una vez y se reutilice.
async function getCurrentYear() {
  "use cache";

  return new Date().getFullYear();
}

export async function SiteFooter({ locale }: SiteFooterProps) {
  const isSpanish = locale === "es";
  const year = await getCurrentYear();
  const links = navigation[locale];

  return (
    <footer className="border-t border-grid-line">
      <GridFrame>
        <Grid>
          <div className="col-span-4 grid-gutter py-14 md:col-span-8 lg:col-span-12">
            <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <BrandLogo className="h-7 w-auto" />
                  <p className="text-lg font-medium tracking-tight">
                    {profile.name}
                  </p>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {profile.role[locale]}
                </p>
              </div>

              <nav
                aria-label={isSpanish ? "Pie de página" : "Footer"}
                className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground"
              >
                {links.map((item) => (
                  <Link
                    key={item.href}
                    href={`/${locale}${item.href}`}
                    className="transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <p className="mt-12 text-sm text-muted-foreground">
              © {year} {profile.name}.{" "}
              {isSpanish
                ? "Todos los derechos reservados."
                : "All rights reserved."}
            </p>
          </div>
        </Grid>
      </GridFrame>
    </footer>
  );
}
