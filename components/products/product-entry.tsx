import Link from "next/link";
import { ProductPreview } from "@/components/products/product-preview";
import { ProductStatusBadge } from "@/components/products/product-status-badge";
import { Grid } from "@/components/shared/grid";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { productCategories } from "@/src/data/navigation/mega-menu";
import type { Product } from "@/src/data/types";

const copy = {
  es: {
    categories: "Categorías",
    problem: "Problema que resuelve",
    features: "Funcionalidades principales",
  },
  en: {
    categories: "Categories",
    problem: "Problem it solves",
    features: "Key features",
  },
} as const;

const categoryTitles = new Map(
  productCategories.map((category) => [category.id, category.title])
);

interface ProductEntryProps {
  product: Product;
  locale: Locale;
}

export function ProductEntry({ product, locale }: ProductEntryProps) {
  const text = copy[locale];
  const features = product.features
    ? localize(product.features, locale)
    : undefined;
  const links = product.links ?? [];
  const categories = product.categories
    .map((id) => categoryTitles.get(id))
    .filter((title): title is NonNullable<typeof title> => Boolean(title))
    .map((title) => localize(title, locale));

  return (
    <Grid as="article" className="border-b border-grid-line">
      <div className="col-span-4 flex flex-col items-start py-10 grid-gutter md:col-span-4 md:py-16 lg:col-span-6">
        <div className="flex flex-wrap items-center gap-3">
          <ProductStatusBadge status={product.status} locale={locale} />
          <span className="text-sm text-muted-foreground">
            {localize(product.type, locale)}
          </span>
        </div>

        <h3 className="mt-6 text-4xl font-medium leading-[1] tracking-[-0.035em] md:text-5xl">
          {product.name}
        </h3>

        <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
          {localize(product.description, locale)}
        </p>

        {categories.length > 0 && (
          <ul
            aria-label={text.categories}
            className="mt-5 flex flex-wrap gap-x-1.5 text-sm text-muted-foreground"
          >
            {categories.map((title) => (
              <li
                key={title}
                className="after:content-[','] last:after:content-none"
              >
                {title}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 w-full border-t border-grid-line pt-6">
          <h4 className="text-sm text-muted-foreground">{text.problem}</h4>
          <p className="mt-3 max-w-lg text-base leading-7">
            {localize(product.problem, locale)}
          </p>
        </div>

        {features && features.length > 0 && (
          <div className="mt-8 w-full border-t border-grid-line pt-6">
            <h4 className="text-sm text-muted-foreground">{text.features}</h4>
            <ul className="mt-2 w-full">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="border-b border-grid-line/60 py-3 text-base leading-7 last:border-b-0"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => {
              const label = localize(link.label, locale);
              const className =
                "rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50";

              return link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={`/${locale}${link.href}`}
                  className={className}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <div className="col-span-4 border-t border-grid-line py-10 grid-gutter md:col-span-4 md:border-t-0 md:border-l md:py-16 lg:col-span-6">
        <ProductPreview
          product={product}
          locale={locale}
          className="aspect-[4/3] w-full md:aspect-[5/4]"
        />
      </div>
    </Grid>
  );
}
