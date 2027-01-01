"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Info,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/useCartStore";
import type { CartItem } from "@/types";
import { EmptyState } from "@/components/shared/EmptyState";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";

const emptySubscribe = () => () => {};

export function CartContent() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  const [pendingRemove, setPendingRemove] = useState<CartItem | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  if (!isClient) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-4">
          {[1, 2].map((key) => (
            <div
              key={key}
              className="h-32 animate-pulse rounded-3xl border border-border bg-sand/50"
            />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-3xl border border-border bg-sand/50" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        description="Explore our curated perfumes, hair & wigs, and everyday skincare essentials to add items to your cart."
        actionLabel="Browse Shop"
        actionHref="/shop"
      />
    );
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_0.9fr] lg:gap-12">
      {/* Cart Items List */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-espresso">{totalItems}</span>{" "}
            {totalItems === 1 ? "item" : "items"} in your cart
          </p>

          <button
            type="button"
            onClick={() => setConfirmClearAll(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-cocoa transition-colors hover:border-destructive/40 hover:text-destructive"
          >
            <Trash2 className="size-3.5" />
            Clear Cart
          </button>
        </div>

        <div className="space-y-4">
          {items.map((item) => {
            const { product, quantity } = item;
            return (
              <article
                key={product.id}
                className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-4 shadow-xs sm:flex-row sm:items-center sm:p-5"
              >
                <div className="flex items-start gap-4 sm:flex-1">
                  <Link
                    href={`/shop/product/${product.slug}`}
                    className="relative size-22 shrink-0 overflow-hidden rounded-2xl bg-sand sm:size-24"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 88px, 96px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col gap-1">
                    <Link
                      href={`/shop/product/${product.slug}`}
                      className="font-heading text-xl font-semibold leading-tight text-espresso transition-colors hover:text-terracotta sm:text-2xl"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {formatPrice(product.price)} each
                      {product.size ? ` · ${product.size}` : ""}
                    </p>
                    <button
                      type="button"
                      onClick={() => setPendingRemove(item)}
                      className="mt-2 inline-flex w-fit items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border/60 pt-3 sm:flex-col sm:items-end sm:gap-3 sm:border-t-0 sm:pt-0">
                  <div className="inline-flex h-10 items-center rounded-full border border-border bg-cream px-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (quantity <= 1) {
                          setPendingRemove(item);
                        } else {
                          updateQuantity(product.id, quantity - 1);
                        }
                      }}
                      aria-label={`Decrease quantity of ${product.name}`}
                      className="flex size-8 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold text-espresso">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label={`Increase quantity of ${product.name}`}
                      className="flex size-8 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>

                  <p className="font-heading text-2xl font-semibold text-espresso">
                    {formatPrice(product.price * quantity)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-cocoa transition-colors hover:text-terracotta"
        >
          <ArrowLeft className="size-4" />
          Continue Shopping
        </Link>
      </div>

      {/* Sticky Order Summary */}
      <aside className="space-y-5 rounded-3xl border border-border bg-sand/55 p-6 lg:sticky lg:top-24">
        <h2 className="font-heading text-2xl font-semibold text-espresso">
          Order Summary
        </h2>

        <dl className="divide-y divide-border/70 border-y border-border/70 text-sm">
          <div className="flex items-center justify-between py-3">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="font-medium text-espresso">
              {formatPrice(subtotal)}
            </dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-muted-foreground">Delivery</dt>
            <dd className="font-medium text-cocoa">Complimentary</dd>
          </div>
        </dl>

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-espresso">Total</span>
          <span className="font-heading text-3xl font-semibold text-espresso">
            {formatPrice(subtotal)}
          </span>
        </div>

        <Link
          href="/checkout"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 text-sm font-medium text-white transition-colors duration-200 hover:bg-terracotta-dark"
        >
          Proceed to Checkout
          <ArrowRight className="size-4" />
        </Link>

        <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-card p-3.5 text-xs leading-relaxed text-cocoa">
          <Info className="mt-0.5 size-4 shrink-0 text-terracotta" />
          <p>
            Review your items before proceeding. No payment details are
            collected during checkout.
          </p>
        </div>
      </aside>

      {/* Confirm single item removal */}
      <ConfirmDialog
        open={pendingRemove !== null}
        onOpenChange={(open) => {
          if (!open) setPendingRemove(null);
        }}
        title="Remove item from cart?"
        description={
          pendingRemove
            ? `Are you sure you want to remove "${pendingRemove.product.name}" from your cart?`
            : ""
        }
        confirmLabel="Remove Item"
        cancelLabel="Keep Item"
        onConfirm={() => {
          if (pendingRemove) {
            removeItem(pendingRemove.product.id);
            setPendingRemove(null);
          }
        }}
      />

      {/* Confirm clear cart */}
      <ConfirmDialog
        open={confirmClearAll}
        onOpenChange={setConfirmClearAll}
        title="Clear your cart?"
        description="This will remove all items from your shopping cart. This action cannot be undone."
        confirmLabel="Clear Cart"
        cancelLabel="Cancel"
        onConfirm={clearCart}
      />
    </div>
  );
}
