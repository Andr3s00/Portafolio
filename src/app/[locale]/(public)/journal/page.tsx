import { Container } from "@/components/shared/container";

export default async function JournalPage({
  params,
}: {
  params: Promise<{ locale: "es" | "en" }>;
}) {
  const { locale } = await params;
}