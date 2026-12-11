"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Footer() {
  const { t } = useI18n();

  const productLinks = [
    { href: "/produits/fenetres-pvc", label: t.footer.windows },
    { href: "/produits/portes-entree", label: t.footer.doors },
    { href: "/produits/volets-roulants", label: t.footer.shutters },
    { href: "/produits/moustiquaires", label: t.footer.screens },
    { href: "/produits/portes-garage", label: t.footer.garage },
  ];

  const serviceLinks = [
    { href: "/services#installation", label: t.footer.installation },
    { href: "/services#reparation", label: t.footer.repair },
    { href: "/services#garantie", label: t.footer.warranty },
    { href: "/mentions-legales", label: t.footer.legal },
    { href: "/politique-de-confidentialite", label: t.footer.privacy },
  ];

  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/logo.png"
            alt={site.name}
            width={220}
            height={184}
            className="h-28 w-auto object-contain"
          />
          <p className="mt-4 text-sm leading-relaxed text-brand-grey">{t.site.description}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-blue">
            {t.common.products}
          </h3>
          <ul className="mt-4 space-y-2">
            {productLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-brand-grey hover:text-brand-blue">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-blue">
            {t.common.services}
          </h3>
          <ul className="mt-4 space-y-2">
            {serviceLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-brand-grey hover:text-brand-blue">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-blue">
            {t.common.contact}
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-brand-grey">
            <li>
              <a href={site.phoneHref} className="hover:text-brand-blue">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                className="hover:text-brand-blue"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </li>
            <li>{site.address}</li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a
              href={site.social.facebook}
              className="text-sm font-medium text-brand-blue"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a
              href={site.social.instagram}
              className="text-sm font-medium text-brand-blue"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-100 py-6 text-center text-xs text-brand-grey">
        © {new Date().getFullYear()} {site.name}. {t.common.allRights}
      </div>
    </footer>
  );
}
