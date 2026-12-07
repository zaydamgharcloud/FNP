import type { Metadata } from "next";
import { MapEmbed } from "@/components/MapEmbed";
import { QuoteForm } from "@/components/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Formulaire, carte, horaires, WhatsApp et téléphone.",
};

export default function ContactPage() {
  return (
    <div className="container-site grid gap-12 py-16 lg:grid-cols-2">
      <div>
        <h1 className="section-title">Contact</h1>
        <p className="section-lead">Écrivez-nous : nous rappelons sous 24 h ouvrées.</p>
        <ul className="mt-8 space-y-3 text-brand-grey-dark">
          <li>
            Téléphone :{" "}
            <a className="font-medium text-brand-blue" href={site.phoneHref}>
              {site.phoneDisplay}
            </a>
          </li>
          <li>
            WhatsApp :{" "}
            <a className="font-medium text-brand-blue" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
              Ouvrir la conversation
            </a>
          </li>
          <li>Adresse : {site.address}</li>
        </ul>
        <h2 className="mt-10 font-semibold text-brand-blue">Horaires</h2>
        <ul className="mt-3 space-y-1 text-sm text-brand-grey">
          {site.hours.map((h) => (
            <li key={h.day}>
              {h.day} : {h.time}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <MapEmbed className="h-80" />
        </div>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
        <h2 className="text-xl font-semibold text-brand-blue">Formulaire</h2>
        <div className="mt-6">
          <QuoteForm />
        </div>
      </div>
    </div>
  );
}
