"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone, UserRound } from "lucide-react";
import { motion } from "motion/react";
import { formatPrice } from "@/lib/format";
import type { OrderSnapshot } from "@/components/checkout/CheckoutForm";

const emptySubscribe = () => () => {};

function readLastOrder(): OrderSnapshot | null {
  try {
    const raw = sessionStorage.getItem("beauty-last-order");
    return raw ? (JSON.parse(raw) as OrderSnapshot) : null;
  } catch {
    return null;
  }
}

export function OrderSuccessContent() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const order = isClient ? readLastOrder() : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-6 text-center shadow-xs sm:p-10"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-terracotta-light text-terracotta-dark"
      >
        <CheckCircle2 className="size-8" aria-hidden="true" />
      </motion.div>

      <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
        Order Confirmed
      </p>
      <h1 className="mt-2 font-heading text-4xl font-semibold text-espresso sm:text-5xl">
        Thank You for Your Order
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        Your order request was successful. No payment was collected and your
        cart has been cleared.
      </p>

      {order && (
        <div className="mt-8 space-y-4 rounded-2xl border border-border bg-sand/50 p-5 text-left">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
            <div>
              <p className="text-xs text-muted-foreground">Order Reference</p>
              <p className="font-heading text-xl font-semibold text-espresso">
                {order.id}
              </p>
            </div>
            <p className="font-heading text-2xl font-semibold text-espresso">
              {formatPrice(order.total)}
            </p>
          </div>

          <ul className="space-y-1.5 text-sm">
            {order.items.map((item) => (
              <li
                key={item.name}
                className="flex items-center justify-between gap-3"
              >
                <span className="text-espresso">
                  {item.name}{" "}
                  <span className="text-muted-foreground">
                    × {item.quantity}
                  </span>
                </span>
                <span className="font-medium text-espresso">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="space-y-2 border-t border-border/70 pt-3 text-xs text-cocoa sm:text-sm">
            <div className="flex items-center gap-2">
              <UserRound className="size-4 shrink-0 text-terracotta" />
              <span>{order.fullName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-terracotta" />
              <span>{order.phone}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-terracotta" />
              <span>{order.address}</span>
            </div>
          </dl>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-terracotta-dark"
        >
          Continue Shopping
          <ArrowRight className="size-4" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-cream px-6 py-3 text-sm font-medium text-espresso transition-colors hover:bg-sand"
        >
          Back to Home
        </Link>
      </div>
    </motion.div>
  );
}
