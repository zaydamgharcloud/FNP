import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const productLinks = [
  { href: "/produits/fenetres-pvc", label: "Fenêtres PVC" },
  { href: "/produits/portes-entree", label: "Portes d'entrée" },
  { href: "/produits/volets-roulants", label: "Volets" },
  { href: "/produits/moustiquaires", label: "Moustiquaires" },
  { href: "/produits/portes-garage", label: "Portes de garage" },
];

const serviceLinks = [
  { href: "/services#installation", label: "Installation" },
  { href: "/services#reparation", label: "Réparation" },
  { href: "/services#garantie", label: "Garantie" },
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-de-confidentialite", label: "Politique de confidentialité" },
];

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/logo.svg" alt={site.name} width={200} height={52} />
          <p className="mt-4 text-sm leading-relaxed text-brand-grey">{site.description}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-blue">Produits</h3>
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
          <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-blue">Services</h3>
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
          <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-blue">Contact</h3>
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
            <a href={site.social.facebook} className="text-sm font-medium text-brand-blue" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href={site.social.instagram} className="text-sm font-medium text-brand-blue" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-100 py-6 text-center text-xs text-brand-grey">
        © {new Date().getFullYear()} {site.name}. Tous droits réservés.
      </div>
    </footer>
  );
}
