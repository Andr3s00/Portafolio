
import { Container } from "@/components/shared/container";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: "es" | "en" }>;
}) {
  const { locale } = await params;

  return (
    <Container className="py-24">
      <p className="text-sm text-muted-foreground">
        {locale === "es" ? "Sobre mí" : "About me"}
      </p>

      <h1 className="mt-4 text-5xl font-semibold tracking-tight">
        {locale === "es" ? "Conóceme." : "Get to know me."}
      </h1>
    </Container>
  );
}
