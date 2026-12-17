import type { ReactNode } from "react";
import { Grid, GridSection } from "@/components/shared/grid";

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
    <GridSection className="border-b-0">
      <Grid className="border-b border-grid-line">
        <div className="col-span-4 pt-16 pb-10 grid-gutter md:col-span-6 md:pt-24 md:pb-14 lg:col-span-8">
          <h1 className="text-[clamp(2.75rem,6.5vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-balance">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">
            {description}
          </p>
        </div>
      </Grid>

      <Grid>
        <aside className="col-span-4 py-8 grid-gutter md:col-span-8 md:py-10 lg:col-span-3 lg:py-16">
          {aside}
        </aside>
        <div className="col-span-4 border-t border-grid-line py-10 grid-gutter md:col-span-8 md:py-12 lg:col-span-8 lg:col-start-5 lg:border-t-0 lg:border-l lg:py-16">
          {children}
        </div>
      </Grid>
    </GridSection>
  );
}
