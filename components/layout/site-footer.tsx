import Link from "next/link";
import { Container } from "@/components/shared/container";

interface SiteFooterProps {
  locale: "es" | "en";
}

export function SiteFooter({ locale }: SiteFooterProps) {
  const isSpanish = locale === "es";

  return (
    <footer className="border-t py-10">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-semibold">Andrés Javier Tellez Chacón</p>
            <p className="mt-1 text-sm text-muted-foreground">
              System Engineer & Developer
            </p>
          </div>

          <div className="flex gap-5 text-sm text-muted-foreground">
            <Link href={`/${locale}/projects`}>
              {isSpanish ? "Proyectos" : "Projects"}
            </Link>
            <Link href={`/${locale}/contact`}>
              {isSpanish ? "Contacto" : "Contact"}
            </Link>
          </div>

          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Andrés Javier Tellez Chacón. {isSpanish ? "Todos los derechos reservados." : "All rights reserved."}
          </p>
        </div>
      </Container>
    </footer>
  );
}
