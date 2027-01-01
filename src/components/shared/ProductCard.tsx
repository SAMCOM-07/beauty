"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag, Star } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/useCartStore";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    addItem(product, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:shadow-md sm:rounded-2xl">
      <Link
        href={`/shop/product/${product.slug}`}
        className="relative aspect-[4/4.2] w-full overflow-hidden bg-sand/70"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-2.5 sm:gap-2 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/shop/product/${product.slug}`}
            className="line-clamp-2 font-heading text-base font-semibold leading-tight text-espresso transition-colors hover:text-terracotta sm:text-xl"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex items-center gap-1 text-[11px] text-cocoa sm:text-xs">
          <Star className="size-3 fill-amber-500 text-amber-500 sm:size-3.5" />
          <span className="font-medium">{product.rating.toFixed(1)}</span>
          {product.size && (
            <>
              <span className="text-muted-foreground">·</span>
              <span className="truncate text-muted-foreground">
                {product.size}
              </span>
            </>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-1.5 sm:flex-row sm:items-center sm:justify-between sm:pt-2">
          <p className="font-heading text-base font-semibold text-espresso sm:text-xl">
            {formatPrice(product.price)}
          </p>

          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex w-full items-center justify-center gap-1 rounded-full border border-terracotta/40 bg-terracotta-light/60 px-2.5 py-1.5 text-[11px] font-medium text-espresso transition-colors duration-200 hover:bg-terracotta hover:text-white active:scale-95 sm:w-auto sm:gap-1.5 sm:px-3.5 sm:text-xs"
          >
            {added ? (
              <>
                <Check className="size-3 sm:size-3.5" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="size-3 sm:size-3.5" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
