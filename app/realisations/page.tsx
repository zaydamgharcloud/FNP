import type { Metadata } from "next";
import { GalleryFilter } from "@/components/GalleryFilter";
import { getRealizations } from "@/lib/data";

export const metadata: Metadata = {
  title: "Réalisations",
  description: "Galerie filtrable : maison, villa, appartement, commerce et avant / après.",
};

export default async function RealizationsPage() {
  const items = await getRealizations();
  return (
    <div className="container-site py-16">
      <h1 className="section-title">Nos réalisations</h1>
      <p className="section-lead">Filtrez par type de bien. Cliquez sur une photo pour le plein écran.</p>
      <div className="mt-10">
        <GalleryFilter items={items} />
      </div>
    </div>
  );
}
