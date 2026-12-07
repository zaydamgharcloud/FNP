import Image from "next/image";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { MapEmbed } from "@/components/MapEmbed";
import { ProductCard } from "@/components/ProductCard";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { getFaq, getProducts, getRealizations, getTestimonials } from "@/lib/data";
import { site } from "@/lib/site";
import { Lightbox } from "@/components/Lightbox";

const reasons = [
  { title: "Installation professionnelle", text: "Poseurs expérimentés, chantier propre, respect des délais." },
  { title: "Produits certifiés CE", text: "Menuiseries conformes, performances mesurables." },
  { title: "Garantie qualité", text: "Matériaux sélectionnés et finitions contrôlées." },
  { title: "Service après-vente", text: "Un interlocuteur unique après la livraison." },
];

const steps = [
  "Prise de contact",
  "Visite et prise de mesures",
  "Devis gratuit",
  "Fabrication",
  "Installation",
  "Service après-vente",
];

export default async function HomePage() {
  const [products, realizations, testimonials, faq] = await Promise.all([
    getProducts(),
    getRealizations(),
    getTestimonials(),
    getFaq(),
  ]);

  const gallery = realizations.slice(0, 6).map((r) => ({
    src: r.image,
    alt: r.title,
  }));

  return (
    <>
      <section className="relative isolate min-h-[88vh] overflow-hidden bg-brand-blue">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80"
          alt="Maison moderne avec menuiseries sur mesure"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark/85 via-brand-blue/70 to-black/20" />
        <div className="container-site relative flex min-h-[88vh] items-center py-20">
          <div className="max-w-2xl text-white reveal">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/80">
              Fenêtres PVC • Portes • Volets • Moustiquaires
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Des solutions sur mesure pour votre maison
            </h1>
            <p className="mt-5 text-lg text-white/85">
              Fabrication sur mesure — Installation professionnelle — Produits certifiés CE
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/devis" className="btn-light">
                Demander un devis
              </Link>
              <Link href="/produits" className="btn-ghost">
                Découvrir nos produits
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-grey-light py-20">
        <div className="container-site">
          <Reveal>
            <h2 className="section-title">Pourquoi nous choisir</h2>
            <p className="section-lead">Quatre engagements concrets, du premier rendez-vous au service après-vente.</p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 80}>
                <article className="h-full rounded-2xl bg-white p-6 shadow-card">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-white">✓</div>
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
            <h2 className="section-title">Nos produits</h2>
            <p className="section-lead">Fenêtres, portes, volets, moustiquaires, baies et portes de garage — tout est fabriqué sur mesure.</p>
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
                <h2 className="section-title">Nos réalisations</h2>
                <p className="section-lead">Maison, appartement, villa — cliquez pour ouvrir en plein écran.</p>
              </div>
              <Link href="/realisations" className="hidden text-sm font-semibold text-brand-blue sm:inline">
                Voir la galerie →
              </Link>
            </div>
          </Reveal>
          <Lightbox items={gallery} />
        </div>
      </section>

      <section className="py-20">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h2 className="section-title">Notre processus</h2>
            <p className="section-lead">Un parcours simple, du premier appel jusqu’au suivi.</p>
          </Reveal>
          <ol className="relative space-y-0 border-l-2 border-brand-blue/20 pl-8">
            {steps.map((step, i) => (
              <li key={step} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <p className="pt-1 font-medium text-brand-grey-dark">{step}</p>
                {i < steps.length - 1 && <p className="mt-2 text-brand-blue">↓</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-brand-grey-light py-20">
        <div className="container-site">
          <h2 className="section-title">Avis clients</h2>
          <div className="mt-8">
            <TestimonialSlider items={testimonials} />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site">
          <h2 className="section-title">Questions fréquentes</h2>
          <div className="mt-8">
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      <section className="bg-brand-grey-light py-20">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Contact rapide</h2>
            <p className="section-lead">Téléphone, WhatsApp, adresse — ou un devis en quelques champs.</p>
            <ul className="mt-6 space-y-2 text-brand-grey-dark">
              <li>
                Téléphone :{" "}
                <a className="font-medium text-brand-blue" href={site.phoneHref}>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                WhatsApp :{" "}
                <a className="font-medium text-brand-blue" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
                  Écrire maintenant
                </a>
              </li>
              <li>Adresse : {site.address}</li>
            </ul>
            <Link href="/devis" className="btn-primary mt-6">
              Demander un devis
            </Link>
            <div className="mt-8">
              <MapEmbed />
            </div>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <h3 className="text-xl font-semibold text-brand-blue">Formulaire de devis</h3>
            <div className="mt-6">
              <QuoteForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
