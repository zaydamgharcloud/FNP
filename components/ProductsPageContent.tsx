"use client";

import { ProductCard } from "@/components/ProductCard";
import { productGroups } from "@/lib/content-i18n";
import type { Product } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function ProductsPageContent({ products }: { products: Product[] }) {
  const { locale, t } = useI18n();
  const groups = productGroups[locale];

  return (
    <div className="container-site py-16">
      <h1 className="section-title">{t.productsPage.title}</h1>
      <p className="section-lead">{t.productsPage.lead}</p>
      {groups.map((g) => {
        const items = products.filter((p) => (g.slugs as readonly string[]).includes(p.slug));
        return (
          <section key={g.title} className="mt-14">
            <h2 className="text-2xl font-semibold text-brand-blue">{g.title}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
