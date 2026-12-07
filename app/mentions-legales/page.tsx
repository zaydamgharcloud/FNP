import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Mentions légales" };

export default function MentionsPage() {
  return (
    <div className="container-site max-w-3xl py-16 prose-p:text-brand-grey">
      <h1 className="section-title">Mentions légales</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-brand-grey">
        <p>Éditeur : {site.name}</p>
        <p>Adresse : {site.address}</p>
        <p>Téléphone : {site.phoneDisplay}</p>
        <p>Email : {site.email}</p>
        <p>
          Le site est un site vitrine et d’administration locale. Les informations sont fournies à titre indicatif et
          peuvent être mises à jour sans préavis.
        </p>
        <p>Hébergeur : à renseigner selon votre prestataire (Vercel, OVH, etc.).</p>
        <p>Directeur de la publication : le gérant de {site.name}.</p>
      </div>
    </div>
  );
}
