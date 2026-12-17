import type { ReactNode } from "react";
import { Container } from "@/components/shared/container";

type FormPageLayoutProps = {
  title: string;
  description: string;
  aside: ReactNode;
  children: ReactNode;
};

export function FormPageLayout({
  title,
  description,
  aside,
  children,
}: FormPageLayoutProps) {
  return (
    <section className="pt-16 pb-28 md:pt-24 md:pb-36">
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-[clamp(2.75rem,6.5vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-balance">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">
            {description}
          </p>
        </div>

        <div className="mt-14 grid gap-10 border-t border-border pt-8 md:mt-20 md:grid-cols-12 md:gap-8 md:pt-10">
          <aside className="md:col-span-3">{aside}</aside>
          <div className="md:col-span-8 md:col-start-5">{children}</div>
        </div>
      </Container>
    </section>
  );
}
