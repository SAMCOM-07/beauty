"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, CheckCircle2, Info, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/useCartStore";
import { EmptyState } from "@/components/shared/EmptyState";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const emptySubscribe = () => () => {};

function generateOrderId(): string {
  return `ORD-${Date.now().toString(36).toUpperCase()}`;
}

const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  phone: z.string().trim().min(7, "Please enter a valid phone number."),
  address: z
    .string()
    .trim()
    .min(8, "Please enter your full delivery address."),
  notes: z.string().trim().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export interface OrderSnapshot {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  total: number;
  itemCount: number;
  items: { name: string; quantity: number; price: number }[];
}

export function CheckoutForm() {
  const router = useRouter();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      address: "",
      notes: "",
    },
  });

  if (!isClient) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1.25fr_0.9fr]">
        <div className="h-96 animate-pulse rounded-3xl border border-border bg-sand/50" />
        <div className="h-72 animate-pulse rounded-3xl border border-border bg-sand/50" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        description="Add perfumes, hair, or skincare items to your cart before proceeding to checkout."
        actionLabel="Browse Shop"
        actionHref="/shop"
      />
    );
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  function onSubmit(values: CheckoutFormValues) {
    const snapshot: OrderSnapshot = {
      id: generateOrderId(),
      fullName: values.fullName,
      phone: values.phone,
      address: values.address,
      total: subtotal,
      itemCount,
      items: items.map(({ product, quantity }) => ({
        name: product.name,
        quantity,
        price: product.price,
      })),
    };

    try {
      sessionStorage.setItem("beauty-last-order", JSON.stringify(snapshot));
    } catch {
      // Ignore storage quota errors
    }

    clearCart();
    router.push("/order/success");
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_0.9fr] lg:gap-12">
      {/* Delivery Details Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8"
      >
        <div className="space-y-1">
          <h2 className="font-heading text-3xl font-semibold text-espresso">
            Delivery Details
          </h2>
          <p className="text-sm text-muted-foreground">
            Enter your contact and delivery information to place your order.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="checkout-name">Full Name</Label>
            <Input
              id="checkout-name"
              placeholder="Amaka Okafor"
              aria-invalid={Boolean(errors.fullName)}
              className="h-11 rounded-xl bg-cream/60"
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="text-xs text-destructive">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="checkout-phone">Phone Number</Label>
            <Input
              id="checkout-phone"
              type="tel"
              placeholder="+234 800 000 0000"
              aria-invalid={Boolean(errors.phone)}
              className="h-11 rounded-xl bg-cream/60"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-xs text-destructive">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="checkout-address">Delivery Address</Label>
          <Textarea
            id="checkout-address"
            rows={3}
            placeholder="Street address, apartment/suite, city, and state"
            aria-invalid={Boolean(errors.address)}
            className="rounded-xl bg-cream/60"
            {...register("address")}
          />
          {errors.address && (
            <p className="text-xs text-destructive">{errors.address.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="checkout-notes">
            Delivery Notes{" "}
            <span className="text-muted-foreground">(Optional)</span>
          </Label>
          <Textarea
            id="checkout-notes"
            rows={2}
            placeholder="Landmark or preferred delivery instructions..."
            className="rounded-xl bg-cream/60"
            {...register("notes")}
          />
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cocoa transition-colors hover:text-terracotta"
          >
            <ArrowLeft className="size-4" />
            Return to Cart
          </Link>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-terracotta px-8 text-sm font-medium text-white transition-colors duration-200 hover:bg-terracotta-dark disabled:opacity-60"
          >
            <CheckCircle2 className="size-4" />
            Place Order
          </button>
        </div>
      </form>

      {/* Sticky Order Summary */}
      <aside className="space-y-5 rounded-3xl border border-border bg-sand/55 p-6 lg:sticky lg:top-24">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-semibold text-espresso">
            Order Summary
          </h2>
          <Link
            href="/cart"
            className="text-xs font-semibold text-terracotta hover:text-terracotta-dark"
          >
            Edit Cart
          </Link>
        </div>

        <ul className="max-h-72 space-y-3.5 overflow-y-auto border-y border-border/70 py-4 pr-1.5">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex items-center gap-3">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-card">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 text-sm">
                <p className="font-medium text-espresso">{product.name}</p>
                <p className="text-xs text-muted-foreground">Qty: {quantity}</p>
              </div>
              <p className="text-sm font-semibold text-espresso">
                {formatPrice(product.price * quantity)}
              </p>
            </li>
          ))}
        </ul>

        <dl className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="font-medium text-espresso">
              {formatPrice(subtotal)}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">Delivery</dt>
            <dd className="font-medium text-cocoa">Complimentary</dd>
          </div>
          <div className="flex items-center justify-between border-t border-border/70 pt-3">
            <dt className="font-semibold text-espresso">Total</dt>
            <dd className="font-heading text-3xl font-semibold text-espresso">
              {formatPrice(subtotal)}
            </dd>
          </div>
        </dl>

        <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-card p-3.5 text-xs leading-relaxed text-cocoa">
          <Info className="mt-0.5 size-4 shrink-0 text-terracotta" />
          <p>
            No card details are collected and no payment is charged when you
            place this order.
          </p>
        </div>
      </aside>
    </div>
  );
}
