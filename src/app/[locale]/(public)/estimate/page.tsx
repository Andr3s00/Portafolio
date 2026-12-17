import type { Metadata } from "next";
import { Suspense } from "react";
import { EstimateForm } from "@/components/forms/estimate-form";
import type { Locale } from "@/lib/i18n";
import {
  estimateCopy,
  resolveEstimateProjectType,
} from "@/src/data/estimate/estimate";

type Props = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: estimateCopy.meta.title[locale],
    description: estimateCopy.meta.description[locale],
  };
}

export default function EstimatePage({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <EstimateContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function EstimateContent({ params, searchParams }: Props) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const rawType = Array.isArray(query.type) ? query.type[0] : query.type;
  const initialType = resolveEstimateProjectType(rawType);

  return <EstimateForm locale={locale} initialType={initialType} />;
}
