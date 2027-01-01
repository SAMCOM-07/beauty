import type { Metadata } from "next";
import { OrderSuccessContent } from "@/components/checkout/OrderSuccessContent";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your order request has been received.",
};

export default function OrderSuccessPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <OrderSuccessContent />
      </div>
    </section>
  );
}
