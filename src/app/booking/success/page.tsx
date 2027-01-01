import { Suspense } from "react";
import type { Metadata } from "next";
import { BookingSuccessContent } from "@/components/booking/BookingSuccessContent";

export const metadata: Metadata = {
  title: "Booking Confirmed",
  description: "Your salon appointment request has been saved.",
};

export default function BookingSuccessPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="mx-auto h-96 max-w-2xl animate-pulse rounded-3xl border border-border bg-sand/50" />
          }
        >
          <BookingSuccessContent />
        </Suspense>
      </div>
    </section>
  );
}
