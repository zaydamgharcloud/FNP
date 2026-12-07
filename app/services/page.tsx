import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Installation, réparation, remplacement, entretien, conseil, prise de mesures, SAV et garantie.",
};

const services = [
  {
    id: "installation",
    title: "Installation",
    text: "Pose complète par des équipes formées : dépose, calage, étanchéité, finitions intérieures et extérieures.",
  },
  {
    id: "reparation",
    title: "Réparation",
    text: "Quincaillerie, joints, lames de volet, motorisations : nous diagnostiquons et réparons lorsque c’est pertinent.",
  },
  {
    id: "remplacement",
    title: "Remplacement",
    text: "Changement de menuiseries anciennes (bois, alu, PVC) avec adaptation des dormants et évacuation des déchets.",
  },
  {
    id: "entretien",
    title: "Entretien",
    text: "Contrôle des joints, lubrification, réglages saisonniers pour conserver les performances d’origine.",
  },
  {
    id: "conseil",
    title: "Conseil",
    text: "Choix des vitrages, coloris, occultation et sécurité selon l’orientation, le voisinage et votre budget.",
  },
  {
    id: "mesures",
    title: "Prise de mesures",
    text: "Relevé précis sur site. Aucune fabrication n’est lancée sans cotes validées.",
  },
  {
    id: "sav",
    title: "Service après-vente",
    text: "Un interlocuteur dédié après la réception. Interventions planifiées rapidement.",
  },
  {
    id: "garantie",
    title: "Garantie",
    text: "Garantie fabricant sur les produits et garantie de pose. Les durées sont indiquées sur chaque devis.",
  },
];

export default function ServicesPage() {
  return (
    <div className="container-site py-16">
      <h1 className="section-title">Nos services</h1>
      <p className="section-lead">
        De la première visite jusqu’à la garantie, nous restons le même partenaire.
      </p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {services.map((s) => (
          <article id={s.id} key={s.id} className="scroll-mt-28 rounded-2xl bg-white p-6 shadow-card">
            <h2 className="text-xl font-semibold text-brand-blue">{s.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-grey">{s.text}</p>
          </article>
        ))}
      </div>
      <Link href="/devis" className="btn-primary mt-12">
        Planifier une visite
      </Link>
    </div>
  );
}
