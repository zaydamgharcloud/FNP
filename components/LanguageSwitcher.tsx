"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n, type Locale } from "@/lib/i18n";

const options: { code: Locale; label: string; flag: string }[] = [
  { code: "it", label: "Italiano", flag: "🇮🇹" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
];

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const current = options.find((o) => o.code === locale) ?? options[0];

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-lg transition hover:border-brand-blue hover:bg-brand-grey-light"
        aria-label={t.common.language}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden>{current.flag}</span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t.common.language}
          className="absolute end-0 z-50 mt-2 min-w-[9.5rem] overflow-hidden rounded-xl border border-gray-100 bg-white py-1 shadow-card"
        >
          {options.map((option) => {
            const selected = option.code === locale;
            return (
              <li key={option.code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={`flex w-full items-center gap-2 px-3 py-2 text-start text-sm transition hover:bg-brand-grey-light ${
                    selected ? "font-semibold text-brand-blue" : "text-brand-grey-dark"
                  }`}
                  onClick={() => {
                    setLocale(option.code);
                    setOpen(false);
                  }}
                >
                  <span aria-hidden>{option.flag}</span>
                  <span>{option.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
