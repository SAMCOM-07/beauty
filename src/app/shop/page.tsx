import type { Metadata } from "next";
import { products } from "@/data/products";
import { PageHeader } from "@/components/shared/PageHeader";
import { CategoryFilter } from "@/components/shop/CategoryFilter";
import { ProductGrid } from "@/components/shop/ProductGrid";

export const metadata: Metadata = {
  title: "Shop All Products",
  description:
    "Browse curated perfumes, hair & wigs, and beauty & skincare essentials priced in Nigerian Naira (₦).",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="Beauty Shop"
        title="Shop All Products"
        description="Curated fragrances, silky hair & wigs, and everyday skincare crafted for effortless radiance."
        backgroundImage="/images/body-1.avif"
        imageAlt="Curated beauty and fragrance collection"
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <CategoryFilter activeCategory="all" />
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-espresso">
                {products.length}
              </span>{" "}
              {products.length === 1 ? "product" : "products"}
            </p>
          </div>

          <ProductGrid products={products} />
        </div>
      </section>
    </>
  );
}
