import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { LanguageProvider } from "@/lib/i18n";
import { site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "fenêtres PVC",
    "portes d'entrée",
    "volets",
    "moustiquaires",
    "baies vitrées",
    "portes de garage",
    "installation menuiserie",
    "devis gratuit",
    "infissi",
    "finestre",
    "ZAHIR INFISSI",
  ],
  openGraph: {
    title: site.name,
    description: site.description,
    locale: "it_IT",
    type: "website",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className={`${outfit.variable} font-sans`}>
        <LanguageProvider>
          <JsonLd />
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
