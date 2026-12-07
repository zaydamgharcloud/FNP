import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default function PrivacyPage() {
  return (
    <div className="container-site max-w-3xl py-16">
      <h1 className="section-title">Politique de confidentialité</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-brand-grey">
        <p>
          Les données du formulaire (nom, téléphone, email, ville, produit, message) servent uniquement à traiter votre
          demande de devis ou de contact. Elles ne sont pas vendues.
        </p>
        <p>
          Base légale : intérêt légitime et mesures précontractuelles. Durée de conservation : 3 ans après le dernier
          échange, sauf obligation comptable plus longue.
        </p>
        <p>
          Vous pouvez demander l’accès, la rectification ou l’effacement à {site.email}. En cas de litige, vous pouvez
          saisir la CNIL.
        </p>
        <p>
          Le site n’utilise pas de publicité comportementale. Des cookies techniques peuvent être nécessaires au
          fonctionnement de l’espace d’administration.
        </p>
      </div>
    </div>
  );
}
