
 
 import { notFound } from "next/navigation";
 import { SiteHeader } from "@/components/layout/site-header";
 import { SiteFooter } from "@/components/layout/site-footer";

 const locales = ["en", "es", "fr", "de", "it"] as const; // Add your supported locales here

export default async function PublicLayout({ 
    children,
    params,
 }: Readonly<{
     children: React.ReactNode;
     params: Promise<{ locale: string }>;
  }>) {

  const { locale } = await params;

  if (!locales.includes(locale as (typeof locales)[number])) {
    notFound();
  }



    return (

    <>
    <SiteHeader locale={locale as "es" | "en"} />
      <main className="min-h-screen">{children}</main>
      <SiteFooter locale={locale as "es" | "en"} />
    </>    

    );
}