"use client";

import { useState } from "react";
import { ProductEntry } from "@/components/products/product-entry";
import { Grid } from "@/components/shared/grid";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { productCategories } from "@/src/data/navigation/mega-menu";
import type { Product, ProductCategoryId } from "@/src/data/types";

interface ProductsExplorerProps {
  products: Product[];
  locale: Locale;
}

export function ProductsExplorer({ products, locale }: ProductsExplorerProps) {
  const [active, setActive] = useState<ProductCategoryId | "all">("all");
  const isSpanish = locale === "es";

  const visible =
    active === "all"
      ? products
      : products.filter((product) => product.categories.includes(active));

  const filters = [
    { id: "all" as const, label: isSpanish ? "Todos" : "All" },
    ...productCategories.map((category) => ({
      id: category.id as ProductCategoryId,
      label: localize(category.title, locale),
    })),
  ];

  return (
    <div>
      <Grid className="border-b border-grid-line">
        <div className="col-span-4 pt-6 grid-gutter md:col-span-2 md:py-8">
          <p className="text-sm text-muted-foreground">
            {isSpanish ? "Categorías" : "Categories"}
          </p>
        </div>

        <div className="col-span-4 border-t border-grid-line pb-6 grid-gutter md:col-span-6 md:border-t-0 md:border-l md:py-8">
          <div
            role="group"
            aria-label={
              isSpanish
                ? "Filtrar productos por categoría"
                : "Filter products by category"
            }
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            {filters.map((filter) => {
              const pressed = active === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setActive(filter.id)}
                  className={cn(
                    "rounded-sm text-left text-sm underline-offset-[6px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                    pressed
                      ? "font-medium text-foreground underline"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </Grid>

      <section aria-labelledby="featured-products-title">
        <Grid>
          <div className="col-span-4 pt-10 pb-4 grid-gutter md:col-span-8 md:pt-12 md:pb-5">
            <h2
              id="featured-products-title"
              className="text-sm text-muted-foreground"
            >
              {isSpanish ? "Productos destacados" : "Featured products"}
            </h2>
          </div>
        </Grid>

        {visible.length > 0 ? (
          <div>
            {visible.map((product) => (
              <ProductEntry key={product.slug} product={product} locale={locale} />
            ))}
          </div>
        ) : (
          <Grid>
            <div className="col-span-4 border-y border-grid-line py-16 grid-gutter md:col-span-8 md:py-24">
              <p className="text-lg leading-8 text-muted-foreground">
                {isSpanish
                  ? "Todavía no hay productos en esta categoría."
                  : "There are no products in this category yet."}
              </p>
              <button
                type="button"
                onClick={() => setActive("all")}
                className="mt-4 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {isSpanish ? "Ver todos los productos" : "View all products"}
              </button>
            </div>
          </Grid>
        )}
      </section>
    </div>
  );
}
