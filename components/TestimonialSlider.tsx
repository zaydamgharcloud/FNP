"use client";

import { useEffect, useState } from "react";
import type { Testimonial } from "@/lib/data";

export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 5000);
    return () => clearInterval(t);
  }, [items.length]);

  const current = items[i];
  if (!current) return null;

  return (
    <div className="rounded-3xl bg-white p-8 shadow-card sm:p-12">
      <p className="text-amber-500" aria-label={`${current.rating} étoiles`}>
        {"★".repeat(current.rating)}
      </p>
      <blockquote className="mt-4 text-2xl font-medium text-brand-blue">“{current.text}”</blockquote>
      <p className="mt-4 text-sm text-brand-grey">
        {current.name} — {current.city}
      </p>
      <div className="mt-6 flex gap-2">
        {items.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Avis ${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-2.5 w-2.5 rounded-full ${idx === i ? "bg-brand-blue" : "bg-gray-300"}`}
          />
        ))}
      </div>
    </div>
  );
}
