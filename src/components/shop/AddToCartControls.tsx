"use client";

import { useState } from "react";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import type { Product } from "@/types";

interface AddToCartControlsProps {
  product: Product;
}

export function AddToCartControls({ product }: AddToCartControlsProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  function handleAdd() {
    addItem(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="inline-flex h-12 w-fit items-center rounded-full border border-border bg-card px-1">
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          aria-label="Decrease quantity"
          className="flex size-10 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand"
        >
          <Minus className="size-4" />
        </button>
        <span className="w-10 text-center text-sm font-semibold text-espresso">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => setQuantity((q) => q + 1)}
          aria-label="Increase quantity"
          className="flex size-10 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand"
        >
          <Plus className="size-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-terracotta px-7 text-sm font-medium text-white transition-all duration-200 hover:bg-terracotta-dark active:scale-[0.98]"
      >
        {added ? (
          <>
            <Check className="size-4" />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingBag className="size-4" />
            Add to Cart
          </>
        )}
      </button>
    </div>
  );
}
