import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { FormPageLayout } from "@/components/forms/form-page-layout";
import type { Locale } from "@/lib/i18n";
import {
  contactCopy,
  resolveContactInterest,
} from "@/src/data/contact/contact";

type Props = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: contactCopy.meta.title[locale],
    description: contactCopy.meta.description[locale],
  };
}

export default function ContactPage({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ContactContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function ContactContent({ params, searchParams }: Props) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const rawInterest = Array.isArray(query.interest)
    ? query.interest[0]
    : query.interest;
  const initialInterest = resolveContactInterest(rawInterest);
  const aside = contactCopy.aside;

  return (
    <FormPageLayout
      title={contactCopy.title[locale]}
      description={contactCopy.description[locale]}
      aside={
        <div className="md:sticky md:top-24">
          <p className="text-sm leading-6 text-muted-foreground">
            {aside.estimatePrompt[locale]}
          </p>
          <Link
            href={`/${locale}/estimate`}
            className="group/link mt-3 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {aside.estimateLink[locale]}
            <ArrowUpRightIcon
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </Link>
        </div>
      }
    >
      <ContactForm locale={locale} initialInterest={initialInterest} />
    </FormPageLayout>
  );
}
