"use client";

import { useEffect, useState } from "react";
import { localizeTestimonials } from "@/lib/content-i18n";
import type { Testimonial } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const { locale } = useI18n();
  const localized = localizeTestimonials(items, locale);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!localized.length) return;
    const t = setInterval(() => setI((v) => (v + 1) % localized.length), 5000);
    return () => clearInterval(t);
  }, [localized.length]);

  useEffect(() => {
    setI(0);
  }, [locale]);

  const current = localized[i];
  if (!current) return null;

  return (
    <div className="rounded-3xl bg-white p-8 shadow-card sm:p-12">
      <p className="text-amber-500" aria-label={`${current.rating}★`}>
        {"★".repeat(current.rating)}
      </p>
      <blockquote className="mt-4 text-2xl font-medium text-brand-blue">“{current.text}”</blockquote>
      <p className="mt-4 text-sm text-brand-grey">
        {current.name} — {current.city}
      </p>
      <div className="mt-6 flex gap-2">
        {localized.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-2.5 w-2.5 rounded-full ${idx === i ? "bg-brand-blue" : "bg-gray-300"}`}
          />
        ))}
      </div>
    </div>
  );
}
