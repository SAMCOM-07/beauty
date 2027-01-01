import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your delivery details and review your order summary.",
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Final Step"
        title="Checkout"
        description="Confirm your delivery details and review your order before placing it."
        backgroundImage="/images/oil-5.avif"
        imageAlt="Beauty checkout"
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CheckoutForm />
        </div>
      </section>
    </>
  );
}
