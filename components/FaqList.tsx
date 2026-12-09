"use client";

import { useState } from "react";
import { localizeFaq } from "@/lib/content-i18n";
import type { FaqItem } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function FaqList({ items }: { items: FaqItem[] }) {
  const { locale } = useI18n();
  const localized = localizeFaq(items, locale);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-white">
      {localized.map((item, i) => (
        <div key={`${locale}-${i}-${item.q}`}>
          <button
            type="button"
            className="flex w-full items-center justify-between px-5 py-4 text-left text-brand-blue"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="font-medium">{item.q}</span>
            <span>{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p className="px-5 pb-5 text-sm leading-relaxed text-brand-grey">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}
