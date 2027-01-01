"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Phone,
  UserRound,
} from "lucide-react";
import { motion } from "motion/react";
import { formatPrice } from "@/lib/format";
import { useBookingStore } from "@/store/useBookingStore";

const emptySubscribe = () => () => {};

function formatDisplayDate(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function BookingSuccessContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("id");

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const bookings = useBookingStore((state) => state.bookings);

  const booking = isClient
    ? bookingId
      ? bookings.find((b) => b.id === bookingId)
      : bookings[0]
    : undefined;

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
        Booking Saved
      </p>
      <h1 className="mt-2 font-heading text-4xl font-semibold text-espresso sm:text-5xl">
        Appointment Confirmed
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        Your booking request has been saved locally. You can review or manage it
        anytime from your Bookings page.
      </p>

      {booking && (
        <div className="mt-8 space-y-4 rounded-2xl border border-border bg-sand/50 p-5 text-left">
          <div className="flex items-center gap-4">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-card">
              <Image
                src={booking.service.image}
                alt={booking.service.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">Ref: {booking.id}</p>
              <h2 className="font-heading text-2xl font-semibold leading-tight text-espresso">
                {booking.service.name}
              </h2>
            </div>
            <p className="font-heading text-xl font-semibold text-espresso">
              {formatPrice(booking.service.price)}
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-2.5 border-t border-border/70 pt-4 text-sm sm:grid-cols-2">
            <div className="flex items-center gap-2 text-espresso">
              <Calendar className="size-4 text-terracotta" />
              <span>{formatDisplayDate(booking.date)}</span>
            </div>
            <div className="flex items-center gap-2 text-espresso">
              <Clock className="size-4 text-terracotta" />
              <span>
                {booking.timeSlot} ({booking.service.duration})
              </span>
            </div>
            <div className="flex items-center gap-2 text-cocoa">
              <UserRound className="size-4 text-terracotta" />
              <span>{booking.customerName}</span>
            </div>
            <div className="flex items-center gap-2 text-cocoa">
              <Phone className="size-4 text-terracotta" />
              <span>{booking.phone}</span>
            </div>
          </dl>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/book"
          className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-terracotta-dark"
        >
          View My Bookings
          <ArrowRight className="size-4" />
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-cream px-6 py-3 text-sm font-medium text-espresso transition-colors hover:bg-sand"
        >
          Explore Services
        </Link>
      </div>
    </motion.div>
  );
}
