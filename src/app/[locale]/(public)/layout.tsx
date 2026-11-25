import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function PublicLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  // El layout padre ([locale]/layout.tsx) ya valida el idioma.
  // Aquí solo estrechamos el tipo antes de pasarlo a header y footer.
  if (!isLocale(locale)) {
    return null;
  }

  return (
    <>
      <SiteHeader locale={locale as Locale} />
      <main className="min-h-screen">{children}</main>
      <SiteFooter locale={locale as Locale} />
    </>
  );
}
