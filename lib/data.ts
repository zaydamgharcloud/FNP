import { readFile, writeFile } from "fs/promises";
import path from "path";

export type Product = {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  advantages: { title: string; text: string }[];
  models: { title: string; text: string }[];
  colors: string[];
};

export type Realization = {
  id: string;
  title: string;
  category: "maison" | "villa" | "appartement" | "commerce" | "avant-apres";
  image: string;
  beforeImage?: string;
};

export type Testimonial = {
  name: string;
  city: string;
  text: string;
  rating: number;
};

export type FaqItem = {
  q: string;
  a: string;
};

const dataDir = path.join(process.cwd(), "data");

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const raw = await readFile(path.join(dataDir, file), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function getProducts(): Promise<Product[]> {
  return readJson<Product[]>("products.json", []);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug);
}

export async function saveProducts(products: Product[]) {
  await writeFile(
    path.join(dataDir, "products.json"),
    JSON.stringify(products, null, 2),
    "utf8"
  );
}

export async function getRealizations(): Promise<Realization[]> {
  return readJson<Realization[]>("realizations.json", []);
}

export async function saveRealizations(items: Realization[]) {
  await writeFile(
    path.join(dataDir, "realizations.json"),
    JSON.stringify(items, null, 2),
    "utf8"
  );
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return readJson<Testimonial[]>("testimonials.json", []);
}

export async function getFaq(): Promise<FaqItem[]> {
  return readJson<FaqItem[]>("faq.json", []);
}
