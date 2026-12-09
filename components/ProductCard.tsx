"use client";

import Image from "next/image";
import Link from "next/link";
import { localizeProduct } from "@/lib/content-i18n";
import type { Product } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function ProductCard({ product }: { product: Product }) {
  const { locale, t } = useI18n();
  const p = localizeProduct(product, locale);

  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-card">
      <div className="relative aspect-[4/3]">
        <Image
          src={p.image}
          alt={p.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-brand-blue">{p.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-brand-grey">{p.shortDescription}</p>
        <Link href={`/produits/${p.slug}`} className="mt-5 inline-flex text-sm font-semibold text-brand-blue">
          {t.product.learnMore}
        </Link>
      </div>
    </article>
  );
}
