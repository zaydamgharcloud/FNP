import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description: "Histoire, mission, valeurs, équipe et zone d’intervention.",
};

const values = [
  { title: "Exactitude", text: "Mesures, délais et devis : ce qui est promis est tenu." },
  { title: "Sobriété", text: "Des solutions durables, sans sur-équipement inutile." },
  { title: "Proximité", text: "Un artisan joignable, pas un centre d’appels anonyme." },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-72">
        <Image
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=80"
          alt="Atelier et chantier menuiserie"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-brand-blue/60" />
        <div className="container-site relative flex h-full items-end pb-10">
          <h1 className="text-4xl font-semibold text-white">À propos</h1>
        </div>
      </section>
      <div className="container-site grid gap-12 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold text-brand-blue">Présentation</h2>
          <p className="mt-4 leading-relaxed text-brand-grey">
            {site.name} conçoit, fabrique et pose des menuiseries sur mesure pour les particuliers et les professionnels.
            Fenêtres PVC, portes, volets, moustiquaires, baies vitrées et portes de garage : un seul interlocuteur pour
            toute la maison.
          </p>
          <h2 className="mt-10 text-2xl font-semibold text-brand-blue">Historique</h2>
          <p className="mt-4 leading-relaxed text-brand-grey">
            Née d’un atelier local, l’entreprise s’est structurée autour de la pose soignée et du suivi de chantier.
            Nous avons conservé une taille humaine pour rester réactifs, tout en sélectionnant des profilés et vitrages
            certifiés CE.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-brand-blue">Mission</h2>
          <p className="mt-4 leading-relaxed text-brand-grey">
            Rendre chaque ouverture plus confortable, plus sûre et plus belle, sans imposer un catalogue figé. Le sur-mesure
            n’est pas une option : c’est le point de départ.
          </p>
          <h2 className="mt-10 text-2xl font-semibold text-brand-blue">Valeurs</h2>
          <ul className="mt-4 space-y-4">
            {values.map((v) => (
              <li key={v.title} className="rounded-2xl bg-brand-grey-light p-4">
                <p className="font-medium text-brand-blue">{v.title}</p>
                <p className="mt-1 text-sm text-brand-grey">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <section className="bg-brand-grey-light py-16">
        <div className="container-site grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-brand-blue">Équipe</h2>
            <p className="mt-4 leading-relaxed text-brand-grey">
              Un bureau d’étude pour les cotes et les plans, des poseurs salariés, un responsable SAV. Les mêmes visages
              du devis à la réception.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-brand-blue">Zone d’intervention</h2>
            <p className="mt-4 leading-relaxed text-brand-grey">{site.zone}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
