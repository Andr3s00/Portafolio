import Link from "next/link";
import { Container } from "@/components/shared/container";

interface SiteFooterProps {
  locale: "es" | "en";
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
            © {year} Andrés Javier Tellez Chacón. {isSpanish ? "Todos los derechos reservados." : "All rights reserved."}
          </p>
        </div>
      </Container>
    </footer>
  );
}
