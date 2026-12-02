import type { Locale } from "@/lib/i18n";

export type Localized<T> = Record<Locale, T>;

export function localize<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}
