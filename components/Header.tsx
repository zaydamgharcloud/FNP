"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  const nav = [
    { href: "/", label: t.nav.home },
    { href: "/produits", label: t.nav.products },
    { href: "/services", label: t.nav.services },
    { href: "/realisations", label: t.nav.realizations },
    { href: "/a-propos", label: t.nav.about },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="container-site flex h-24 items-center justify-between gap-4">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt={site.name}
            width={220}
            height={184}
            priority
            className="h-20 w-auto max-w-none object-contain"
          />
        </Link>
        <nav className="hidden items-center gap-5 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${
                  active ? "text-brand-blue" : "text-brand-grey hover:text-brand-blue"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <LanguageSwitcher />
          <Link href="/devis" className="btn-primary py-2.5">
            {t.nav.quote}
          </Link>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-brand-blue"
            aria-label={t.common.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-gray-100 bg-white lg:hidden">
          <nav className="container-site flex flex-col gap-3 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-brand-grey-dark"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/devis" className="btn-primary" onClick={() => setOpen(false)}>
              {t.nav.quote}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
