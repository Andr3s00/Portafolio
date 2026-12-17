import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import type { Solution, SolutionImplementation } from "@/src/data/types";

const copy = {
  es: { related: "Implementaciones" },
  en: { related: "Implementations" },
} as const;

interface SolutionEntryProps {
  solution: Solution;
  related: SolutionImplementation[];
  locale: Locale;
}

export function SolutionEntry({
  solution,
  related,
  locale,
}: SolutionEntryProps) {
  const text = copy[locale];

  return (
    <li
      id={solution.id}
      className="grid scroll-mt-24 grid-cols-[2.25rem_1fr] gap-x-3 border-b border-grid-line py-8 md:grid-cols-[3.5rem_1fr] md:gap-x-6 md:py-10"
    >
      <span className="pt-1 font-mono text-[11px] tracking-[0.12em] text-muted-foreground md:pt-1.5">
        {solution.number}
      </span>

      <div>
        <h3 className="text-2xl font-medium leading-tight tracking-[-0.025em] md:text-3xl">
          {localize(solution.title, locale)}
        </h3>

        <p className="mt-3 max-w-lg text-base leading-7 text-muted-foreground">
          {localize(solution.description, locale)}
        </p>

        {related.length > 0 && (
          <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-sm">
            <span className="text-muted-foreground">{text.related}</span>
            <ul className="flex flex-wrap gap-x-1.5">
              {related.map((implementation) => (
                <li
                  key={implementation.id}
                  className="after:content-[','] last:after:content-none"
                >
                  <a
                    href={`#${implementation.id}`}
                    className="rounded-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    {implementation.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </li>
  );
}
