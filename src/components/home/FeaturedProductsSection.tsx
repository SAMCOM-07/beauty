import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { productCategories } from "@/data/categories";
import { getFeaturedProducts } from "@/data/products";
import { ProductCard } from "@/components/shared/ProductCard";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function FeaturedProductsSection() {
  const featuredProducts = getFeaturedProducts();

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-2xl space-y-4 text-center">
          <h2 className="font-heading text-4xl font-semibold leading-[1.05] text-espresso sm:text-5xl">
            Premium Products
            <br />
            for Your Glow
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Explore curated perfumes, hair &amp; wigs, and everyday skincare —
            priced in Nigerian Naira (₦).
          </p>

          {/* Quick category links matching PRD outreach flow */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <Link
              href="/shop"
              className="rounded-full bg-espresso px-4 py-1.5 text-xs font-medium text-cream transition-colors hover:bg-terracotta"
            >
              All Products
            </Link>
            {productCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop/${cat.slug}`}
                className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_2fr]">
          {/* Editorial promo tile on the left matching landing page mockup */}
          <Reveal className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl bg-[#3a281d] p-7 text-cream lg:min-h-full">
            <Image
              src="/images/skin-care-4.avif"
              alt="Curated beauty collection"
              fill
              sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 35vw, 420px"
              className="object-cover opacity-80"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#231710]/90 via-[#231710]/35 to-transparent"
              aria-hidden="true"
            />
            <div className="relative space-y-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-terracotta-light uppercase">
                Signature Edit
              </p>
              <h3 className="font-heading text-3xl font-semibold leading-tight sm:text-4xl">
                Curated Rituals for Skin, Hair &amp; Scent
              </h3>
              <p className="text-sm text-cream/80">
                Mix and match everyday favorites for effortless daily radiance.
              </p>
              <Link
                href="/shop"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-dark"
              >
                Shop All
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>

          {/* Featured products grid */}
          <StaggerGrid className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
