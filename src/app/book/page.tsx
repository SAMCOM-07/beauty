import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { BookingsList } from "@/components/booking/BookingsList";

export const metadata: Metadata = {
  title: "My Bookings",
  description:
    "View and manage your saved salon and spa appointment requests.",
};

export default function BookingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Appointments"
        title="My Bookings"
        description="Review your upcoming saved salon and spa appointments right from your browser."
        backgroundImage="/images/oil-3.avif"
        imageAlt="Saved beauty appointments"
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BookingsList />
        </div>
      </section>
    </>
  );
}
