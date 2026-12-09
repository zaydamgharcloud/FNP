import type { Metadata } from "next";
import { ProductsPageContent } from "@/components/ProductsPageContent";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Produits",
  description:
    "Fenêtres PVC, portes d'entrée, volets, moustiquaires, baies vitrées et portes de garage sur mesure.",
};

export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductsPageContent products={products} />;
}
