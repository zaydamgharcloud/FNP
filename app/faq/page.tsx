import type { Metadata } from "next";
import { FaqPageContent } from "@/components/FaqPageContent";
import { getFaq } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Questions fréquentes sur les devis, délais, garanties et interventions.",
};

export default async function FaqPage() {
  const items = await getFaq();
  return <FaqPageContent items={items} />;
}
