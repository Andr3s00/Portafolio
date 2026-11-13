import { notFound } from "next/navigation";

const locales = ["en", "es"] as const;

export function generateStaticParams() {
    return locales.map((locale)=> ({ locale}));
}

export default async function LocaleLayout({
    children,
    params,
}: Readonly <{
children: React.ReactNode;
params: Promise<{ locale: string }>;    

}>) {
   const { locale } = await params;

  if (!locales.includes(locale as (typeof locales)[number])) {
    notFound();
  } 

    return children;
}