"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Item = { src: string; alt: string };

export function Lightbox({ items }: { items: Item[] }) {
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (index === null) return;
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <button
            key={item.src + i}
            type="button"
            onClick={() => setIndex(i)}
            className="group overflow-hidden rounded-2xl bg-brand-grey-light text-left shadow-card"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <p className="px-4 py-3 text-sm font-medium text-brand-grey-dark">{item.alt}</p>
          </button>
        ))}
      </div>
      {index !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setIndex(null)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 text-2xl text-white"
            onClick={() => setIndex(null)}
            aria-label="Fermer"
          >
            ✕
          </button>
          <button
            type="button"
            className="absolute left-4 text-3xl text-white"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((index - 1 + items.length) % items.length);
            }}
            aria-label="Précédent"
          >
            ‹
          </button>
          <div className="relative h-[80vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={items[index].src} alt={items[index].alt} fill className="object-contain" sizes="100vw" />
          </div>
          <button
            type="button"
            className="absolute right-4 text-3xl text-white"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((index + 1) % items.length);
            }}
            aria-label="Suivant"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
