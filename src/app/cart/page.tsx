import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { CartContent } from "@/components/cart/CartContent";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description:
    "Review your selected perfumes, hair, and skincare items before checkout.",
};

export default function CartPage() {
  return (
    <>
      <PageHeader
        eyebrow="Your Bag"
        title="Shopping Cart"
        description="Adjust quantities, remove items, or proceed to checkout whenever you are ready."
        backgroundImage="/images/oil-5.avif"
        imageAlt="Beauty shopping cart"
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CartContent />
        </div>
      </section>
    </>
  );
}
