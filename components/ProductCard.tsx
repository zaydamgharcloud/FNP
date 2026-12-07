import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-card">
      <div className="relative aspect-[4/3]">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-brand-blue">{product.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-brand-grey">{product.shortDescription}</p>
        <Link href={`/produits/${product.slug}`} className="mt-5 inline-flex text-sm font-semibold text-brand-blue">
          En savoir plus →
        </Link>
      </div>
    </article>
  );
}
