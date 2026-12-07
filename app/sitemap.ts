import { getProducts } from "@/lib/data";
import { site } from "@/lib/site";

export default async function sitemap() {
  const products = await getProducts();
  const staticRoutes = ["", "/produits", "/services", "/realisations", "/a-propos", "/contact", "/devis", "/faq", "/mentions-legales", "/politique-de-confidentialite"];
  return [
    ...staticRoutes.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
    })),
    ...products.map((p) => ({
      url: `${site.url}/produits/${p.slug}`,
      lastModified: new Date(),
    })),
  ];
}
