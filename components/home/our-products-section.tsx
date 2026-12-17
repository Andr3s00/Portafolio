import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { ProductPreview } from "@/components/products/product-preview";
import { ProductStatusBadge } from "@/components/products/product-status-badge";
import { Container } from "@/components/shared/container";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import { homeCopy } from "@/src/data/home/home";
import { products } from "@/src/data/products/products";

export function OurProductsSection({ locale }: { locale: Locale }) {
  const text = homeCopy.products;

  if (products.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="our-products-title"
      className="border-t border-border bg-tone-neutral py-24 md:py-32"
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-24">
              <h2
                id="our-products-title"
                className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl"
              >
                {text.title[locale]}
              </h2>
              <p className="mt-5 max-w-sm text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
                {text.description[locale]}
              </p>
              <Link
                href={`/${locale}/products`}
                className="group/link mt-8 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {text.allLink[locale]}
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            {products.map((product) => {
              const links = product.links ?? [];

              return (
                <article
                  key={product.slug}
                  className="border-t border-border pt-8 md:pt-10"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <ProductStatusBadge
                      status={product.status}
                      locale={locale}
                    />
                    <span className="text-sm text-muted-foreground">
                      {localize(product.type, locale)}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-start">
                    <div className="flex flex-col items-start md:col-span-7">
                      <h3 className="text-3xl font-medium leading-[1.05] tracking-[-0.03em] md:text-4xl">
                        {product.name}
                      </h3>

                      <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
                        {localize(product.description, locale)}
                      </p>

                      {links.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                          {links.map((link) => {
                            const label = localize(link.label, locale);

                            return link.external ? (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/link inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                              >
                                {label}
                                <ArrowUpRightIcon
                                  aria-hidden="true"
                                  className="size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                                />
                              </a>
                            ) : (
                              <Link
                                key={link.href}
                                href={`/${locale}${link.href}`}
                                className="group/link inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                              >
                                {label}
                                <ArrowUpRightIcon
                                  aria-hidden="true"
                                  className="size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                                />
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-5">
                      <ProductPreview
                        product={product}
                        locale={locale}
                        className="aspect-[4/3] w-full"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
