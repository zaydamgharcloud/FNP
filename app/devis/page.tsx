import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Demander un devis",
  description: "Formulaire de devis gratuit : visite et prise de mesures sans engagement.",
};

export default function DevisPage() {
  return (
    <div className="container-site max-w-3xl py-16">
      <h1 className="section-title">Demander un devis</h1>
      <p className="section-lead">
        Indiquez vos coordonnées et le produit souhaité. Nous organisons la visite et la prise de mesures.
      </p>
      <div className="mt-10 rounded-3xl bg-white p-6 shadow-card sm:p-8">
        <QuoteForm />
      </div>
    </div>
  );
}
