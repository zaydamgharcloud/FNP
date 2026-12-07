import type { Metadata } from "next";
import { FaqList } from "@/components/FaqList";
import { getFaq } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Questions fréquentes sur les devis, délais, garanties et interventions.",
};

export default async function FaqPage() {
  const items = await getFaq();
  return (
    <div className="container-site max-w-3xl py-16">
      <h1 className="section-title">FAQ</h1>
      <p className="section-lead">Les réponses les plus demandées, avant même le premier rendez-vous.</p>
      <div className="mt-10">
        <FaqList items={items} />
      </div>
    </div>
  );
}
