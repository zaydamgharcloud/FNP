"use client";

import { useState } from "react";
import type { Realization } from "@/lib/data";
import { Lightbox } from "./Lightbox";

const filters: { id: Realization["category"] | "all"; label: string }[] = [
  { id: "all", label: "Tout" },
  { id: "maison", label: "Maison" },
  { id: "villa", label: "Villa" },
  { id: "appartement", label: "Appartement" },
  { id: "commerce", label: "Commerce" },
  { id: "avant-apres", label: "Avant / Après" },
];

export function GalleryFilter({ items }: { items: Realization[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = items.filter((item) => filter === "all" || item.category === filter);

  const lightboxItems = visible.flatMap((item) => {
    const out = [{ src: item.image, alt: item.title }];
    if (item.beforeImage) out.unshift({ src: item.beforeImage, alt: `${item.title} — avant` });
    return out;
  });

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              filter === f.id ? "bg-brand-blue text-white" : "bg-brand-grey-light text-brand-grey-dark"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <Lightbox items={lightboxItems} />
    </div>
  );
}
