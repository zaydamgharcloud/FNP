import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Produits",
  description:
    "Fenêtres PVC, portes d'entrée, volets, moustiquaires, baies vitrées et portes de garage sur mesure.",
};

export default async function ProductsPage() {
  const products = await getProducts();
  const groups = [
    { title: "Fenêtres PVC", slugs: ["fenetres-pvc", "baies-vitrees"] },
    { title: "Portes d'entrée", slugs: ["portes-entree"] },
    { title: "Volets", slugs: ["volets-roulants", "volets-battants", "volets-motorises"] },
    { title: "Moustiquaires", slugs: ["moustiquaires"] },
    { title: "Portes de garage", slugs: ["portes-garage"] },
  ];

  return (
    <div className="container-site py-16">
      <h1 className="section-title">Nos produits</h1>
      <p className="section-lead">Toutes les catégories, fabriquées sur mesure et posées par nos équipes.</p>
      {groups.map((g) => {
        const items = products.filter((p) => g.slugs.includes(p.slug));
        return (
          <section key={g.title} className="mt-14">
            <h2 className="text-2xl font-semibold text-brand-blue">{g.title}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
