import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Info,
  Star,
} from "lucide-react";
import { productCategories } from "@/data/categories";
import { getProductBySlug, products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { ProductCard } from "@/components/shared/ProductCard";
import { AddToCartControls } from "@/components/shop/AddToCartControls";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = productCategories.find((c) => c.slug === product.category);
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) =>
      a.category === product.category && b.category !== product.category
        ? -1
        : b.category === product.category && a.category !== product.category
          ? 1
          : 0
    )
    .slice(0, 4);

  return (
    <>
      {/* Breadcrumb bar */}
      <div className="border-b border-border/70 bg-sand/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-3 text-xs text-muted-foreground sm:px-6 lg:px-8">
          <Link href="/" className="transition-colors hover:text-terracotta">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <Link
            href="/shop"
            className="transition-colors hover:text-terracotta"
          >
            Shop
          </Link>
          {category && (
            <>
              <ChevronRight className="size-3.5" />
              <Link
                href={`/shop/${category.slug}`}
                className="transition-colors hover:text-terracotta"
              >
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight className="size-3.5" />
          <span className="truncate font-medium text-espresso">
            {product.name}
          </span>
        </div>
      </div>

      {/* Product detail split */}
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Image */}
            <Reveal className="relative aspect-[4/4.2] w-full overflow-hidden rounded-3xl border border-border bg-sand">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 50vw, 600px"
                className="object-cover"
              />
            </Reveal>

            {/* Info */}
            <Reveal delay={0.08} className="space-y-6">
              <div className="space-y-3">
                {category && (
                  <Link
                    href={`/shop/${category.slug}`}
                    className="inline-flex rounded-full bg-terracotta-light px-3.5 py-1 text-xs font-semibold tracking-wide text-terracotta-dark uppercase transition-colors hover:bg-terracotta hover:text-white"
                  >
                    {category.name}
                  </Link>
                )}

                <h1 className="font-heading text-4xl font-semibold leading-tight text-espresso sm:text-5xl">
                  {product.name}
                </h1>

                <div className="flex flex-wrap items-center gap-3 text-sm text-cocoa">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Star className="size-4 fill-amber-500 text-amber-500" />
                    {product.rating.toFixed(1)}
                    <span className="text-muted-foreground">(Sample)</span>
                  </span>
                  {product.size && (
                    <>
                      <span className="text-border">•</span>
                      <span className="text-muted-foreground">
                        {product.size}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <p className="font-heading text-3xl font-semibold text-espresso sm:text-4xl">
                {formatPrice(product.price)}
              </p>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {product.description}
              </p>

              {/* Details list */}
              <ul className="space-y-2.5 border-y border-border/70 py-5">
                {product.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm text-espresso/90"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-terracotta" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              {/* Quantity + Add to cart */}
              <AddToCartControls product={product} />

              {/* Store notice */}
              <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-sand/60 p-4 text-xs leading-relaxed text-cocoa">
                <Info className="mt-0.5 size-4 shrink-0 text-terracotta" />
                <p>
                  Carefully packed and dispatched with care. Easy returns
                  within 7 days on unopened items.
                </p>
              </div>

              <Link
                href={category ? `/shop/${category.slug}` : "/shop"}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cocoa transition-colors hover:text-terracotta"
              >
                <ArrowLeft className="size-4" />
                Back to {category ? category.name : "Shop"}
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related products */}
      <section className="border-t border-border/70 bg-sand/40 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-heading text-3xl font-semibold text-espresso sm:text-4xl">
              You May Also Like
            </h2>
            <Link
              href="/shop"
              className="text-sm font-semibold text-terracotta transition-colors hover:text-terracotta-dark"
            >
              View All
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {relatedProducts.map((related) => (
              <StaggerItem key={related.id}>
                <ProductCard product={related} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
