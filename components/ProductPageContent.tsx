"use client";

import Image from "next/image";
import Link from "next/link";
import { Lightbox } from "@/components/Lightbox";
import { localizeProduct } from "@/lib/content-i18n";
import type { Product } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function ProductPageContent({ product }: { product: Product }) {
  const { locale, t } = useI18n();
  const p = localizeProduct(product, locale);

  return (
    <div>
      <section className="relative h-[48vh] min-h-[320px]">
        <Image src={p.image} alt={p.title} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-brand-blue/55" />
        <div className="container-site relative flex h-full items-end pb-10">
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">{p.title}</h1>
        </div>
      </section>
      <div className="container-site py-16">
        <p className="max-w-3xl text-lg leading-relaxed text-brand-grey">{p.description}</p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {p.advantages.map((a) => (
            <article key={a.title} className="rounded-2xl bg-brand-grey-light p-6">
              <h2 className="font-semibold text-brand-blue">{a.title}</h2>
              <p className="mt-2 text-sm text-brand-grey">{a.text}</p>
            </article>
          ))}
        </div>
        <h2 className="mt-14 text-2xl font-semibold text-brand-blue">{t.product.models}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {p.models.map((m) => (
            <article key={m.title} className="rounded-2xl border border-gray-100 p-5">
              <h3 className="font-medium text-brand-grey-dark">{m.title}</h3>
              <p className="mt-2 text-sm text-brand-grey">{m.text}</p>
            </article>
          ))}
        </div>
        <h2 className="mt-14 text-2xl font-semibold text-brand-blue">{t.product.colors}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.colors.map((c) => (
            <span key={c} className="rounded-full bg-brand-grey-light px-4 py-2 text-sm text-brand-grey-dark">
              {c}
            </span>
          ))}
        </div>
        <h2 className="mt-14 text-2xl font-semibold text-brand-blue">{t.product.gallery}</h2>
        <div className="mt-6">
          <Lightbox items={p.gallery.map((src, i) => ({ src, alt: `${p.title} ${i + 1}` }))} />
        </div>
        <Link href="/devis" className="btn-primary mt-12">
          {t.product.quoteForProduct}
        </Link>
      </div>
    </div>
  );
}
