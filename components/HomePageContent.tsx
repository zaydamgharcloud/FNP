"use client";

import Image from "next/image";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { Lightbox } from "@/components/Lightbox";
import { MapEmbed } from "@/components/MapEmbed";
import { ProductCard } from "@/components/ProductCard";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { useI18n } from "@/lib/i18n";
import type { FaqItem, Product, Realization, Testimonial } from "@/lib/data";
import { site } from "@/lib/site";

type Props = {
  products: Product[];
  realizations: Realization[];
  testimonials: Testimonial[];
  faq: FaqItem[];
};

export function HomePageContent({ products, realizations, testimonials, faq }: Props) {
  const { t } = useI18n();

  const gallery = realizations.slice(0, 6).map((r) => ({
    src: r.image,
    alt: r.title,
  }));

  return (
    <>
      <section className="relative isolate min-h-[88vh] overflow-hidden bg-brand-blue">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80"
          alt={t.home.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark/85 via-brand-blue/70 to-black/20" />
        <div className="container-site relative flex min-h-[88vh] items-center py-20">
          <div className="max-w-2xl text-white reveal">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/80">{t.home.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              {t.home.title}
            </h1>
            <p className="mt-5 text-lg text-white/85">{t.home.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/devis" className="btn-light">
                {t.home.ctaQuote}
              </Link>
              <Link href="/produits" className="btn-ghost">
                {t.home.ctaProducts}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-grey-light py-20">
        <div className="container-site">
          <Reveal>
            <h2 className="section-title">{t.home.whyTitle}</h2>
            <p className="section-lead">{t.home.whyLead}</p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 80}>
                <article className="h-full rounded-2xl bg-white p-6 shadow-card">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-white">
                    ✓
                  </div>
                  <h3 className="mt-4 font-semibold text-brand-blue">{r.title}</h3>
                  <p className="mt-2 text-sm text-brand-grey">{r.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site">
          <Reveal>
            <h2 className="section-title">{t.home.productsTitle}</h2>
            <p className="section-lead">{t.home.productsLead}</p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-grey-light py-20">
        <div className="container-site">
          <Reveal>
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h2 className="section-title">{t.home.realizationsTitle}</h2>
                <p className="section-lead">{t.home.realizationsLead}</p>
              </div>
              <Link href="/realisations" className="hidden text-sm font-semibold text-brand-blue sm:inline">
                {t.common.seeGallery}
              </Link>
            </div>
          </Reveal>
          <Lightbox items={gallery} />
        </div>
      </section>

      <section className="py-20">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h2 className="section-title">{t.home.processTitle}</h2>
            <p className="section-lead">{t.home.processLead}</p>
          </Reveal>
          <ol className="relative space-y-0 border-l-2 border-brand-blue/20 pl-8">
            {t.home.steps.map((step, i) => (
              <li key={step} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <p className="pt-1 font-medium text-brand-grey-dark">{step}</p>
                {i < t.home.steps.length - 1 && <p className="mt-2 text-brand-blue">↓</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-brand-grey-light py-20">
        <div className="container-site">
          <h2 className="section-title">{t.home.testimonialsTitle}</h2>
          <div className="mt-8">
            <TestimonialSlider items={testimonials} />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site">
          <h2 className="section-title">{t.home.faqTitle}</h2>
          <div className="mt-8">
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      <section className="bg-brand-grey-light py-20">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title">{t.home.contactTitle}</h2>
            <p className="section-lead">{t.home.contactLead}</p>
            <ul className="mt-6 space-y-2 text-brand-grey-dark">
              <li>
                {t.common.phone} :{" "}
                <a className="font-medium text-brand-blue" href={site.phoneHref}>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                WhatsApp :{" "}
                <a
                  className="font-medium text-brand-blue"
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.common.writeNow}
                </a>
              </li>
              <li>
                {t.common.address} : {site.address}
              </li>
            </ul>
            <Link href="/devis" className="btn-primary mt-6">
              {t.home.ctaQuote}
            </Link>
            <div className="mt-8">
              <MapEmbed />
            </div>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <h3 className="text-xl font-semibold text-brand-blue">{t.home.quoteFormTitle}</h3>
            <div className="mt-6">
              <QuoteForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
