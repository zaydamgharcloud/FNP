import { site } from "@/lib/site";

export function MapEmbed({ className = "" }: { className?: string }) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=14&output=embed`;
  return (
    <iframe
      title="Carte Google — localisation"
      src={src}
      className={`h-72 w-full rounded-2xl border-0 shadow-card ${className}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
