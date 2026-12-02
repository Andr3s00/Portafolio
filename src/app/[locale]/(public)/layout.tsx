
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MotionProvider } from "@/components/shared/motion-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { isLocale } from "@/lib/i18n";

type Props = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export default function PublicLayout({
  children,
  params,
}: Props) {
  return (
    <Suspense fallback={<main className="min-h-screen">{children}</main>}>
      <PublicLayoutContent params={params}>
        {children}
      </PublicLayoutContent>
    </Suspense>
  );
}

async function PublicLayoutContent({
  children,
  params,
}: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const isSpanish = locale === "es";

  return (
    <MotionProvider>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        {isSpanish ? "Saltar al contenido" : "Skip to content"}
      </a>
      <SiteHeader locale={locale} />
      <main id="contenido" className="min-h-screen">
        {children}
      </main>
      <SiteFooter locale={locale} />
    </MotionProvider>
  );
}
