import { Grid } from "@/components/shared/grid";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { cn } from "@/lib/utils";
import type { ApproachStep } from "@/src/data/types";

interface ApproachStepsProps {
  steps: ApproachStep[];
  locale: Locale;
}

export function ApproachSteps({ steps, locale }: ApproachStepsProps) {
  return (
    <Grid as="ol">
      {steps.map((step, index) => (
        <li
          key={step.id}
          className={cn(
            "col-span-4 py-8 grid-gutter md:col-span-8 md:py-10 lg:col-span-4",
            index < steps.length - 1 && "border-b border-grid-line lg:border-b-0",
            index > 0 && "lg:border-l lg:border-grid-line"
          )}
        >
          <span className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground">
            {step.number}
          </span>
          <h3 className="mt-5 text-2xl font-medium tracking-[-0.025em] md:text-3xl">
            {localize(step.title, locale)}
          </h3>
          <p className="mt-4 max-w-xs text-base leading-7 text-muted-foreground">
            {localize(step.description, locale)}
          </p>
        </li>
      ))}
    </Grid>
  );
}
