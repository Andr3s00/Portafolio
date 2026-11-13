import Link from "next/link";
import { Container } from "@/components/shared/container";
import { navigation } from "@/src/data/navigation/navigation";


interface SiteHeaderProps {
  locale: "es" | "en";
}

export function SiteHeader({ locale }: SiteHeaderProps) {
  const links = navigation[locale];

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link
            href={`/${locale}`}
            className="text-lg font-semibold tracking-tight"
          >
            Andrés Javier Tellez Chacón
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {links.map((item) => (
              <Link
                key={item.href}
                href={`/${locale}${item.href}`}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={`/${locale === "es" ? "en" : "es"}`}
              className="text-sm font-medium"
            >
              {locale === "es" ? "EN" : "ES"}
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
}