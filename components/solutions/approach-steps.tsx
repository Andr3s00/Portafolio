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
    <ol className="grid border-t border-border md:grid-cols-3">
      {steps.map((step, index) => (
        <li
          key={step.id}
          className={cn(
            "border-b border-border py-8 last:border-b-0 md:border-b-0 md:py-10",
            index > 0 && "md:border-l md:border-border md:pl-8",
            index < steps.length - 1 && "md:pr-8"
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
    </ol>
  );
}
