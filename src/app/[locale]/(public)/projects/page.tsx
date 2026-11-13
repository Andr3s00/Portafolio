
import { Container } from "@/components/shared/container";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: "es" | "en" }>;
}) {
  const { locale } = await params;

  return (
    <Container className="py-24">
      <p className="text-sm text-muted-foreground">
        {locale === "es" ? "Proyectos" : "Projects"}
      </p>

      <h1 className="mt-4 text-5xl font-semibold tracking-tight">
        {locale === "es" ? "Mis Proyectos" : "My Projects"}
      </h1>
    </Container>
  );
}
