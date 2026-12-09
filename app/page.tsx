import { HomePageContent } from "@/components/HomePageContent";
import { getFaq, getProducts, getRealizations, getTestimonials } from "@/lib/data";

export default async function HomePage() {
  const [products, realizations, testimonials, faq] = await Promise.all([
    getProducts(),
    getRealizations(),
    getTestimonials(),
    getFaq(),
  ]);

  return (
    <HomePageContent
      products={products}
      realizations={realizations}
      testimonials={testimonials}
      faq={faq}
    />
  );
}
