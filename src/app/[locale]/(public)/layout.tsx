
import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { Locale } from "@/lib/i18n";

type Props = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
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

  return (
    <>
      <SiteHeader locale={locale} />
      <main className="min-h-screen">{children}</main>
      <SiteFooter locale={locale} />
    </>
  );
}
