
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n";

type Props = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
  params,
}: Props) {
  return (
    <Suspense
      fallback={<div className="min-h-screen" />}
    >
      <LocaleContent params={params}>
        {children}
      </LocaleContent>
    </Suspense>
  );
}

async function LocaleContent({
  children,
  params,
}: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return children;
}
