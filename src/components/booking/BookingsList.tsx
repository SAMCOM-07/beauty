"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  CalendarX2,
  Clock,
  Phone,
  Trash2,
  UserRound,
} from "lucide-react";
import { formatPrice } from "@/lib/format";
import { useBookingStore } from "@/store/useBookingStore";
import type { BookingRecord } from "@/types";
import { EmptyState } from "@/components/shared/EmptyState";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";

const emptySubscribe = () => () => {};

function formatDisplayDate(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function BookingsList() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const bookings = useBookingStore((state) => state.bookings);
  const removeBooking = useBookingStore((state) => state.removeBooking);
  const clearBookings = useBookingStore((state) => state.clearBookings);

  const [pendingDelete, setPendingDelete] = useState<BookingRecord | null>(
    null
  );
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  if (!isClient) {
    return (
      <div className="grid gap-5 md:grid-cols-2">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="h-44 animate-pulse rounded-3xl border border-border bg-sand/50"
          />
        ))}
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <EmptyState
        icon={CalendarX2}
        title="No bookings yet"
        description="You have not saved any salon or spa appointments yet. Explore our services to choose your next treatment."
        actionLabel="Explore Services"
        actionHref="/services"
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
        <p className="text-sm text-muted-foreground">
          You have{" "}
          <span className="font-semibold text-espresso">{bookings.length}</span>{" "}
          {bookings.length === 1 ? "saved booking" : "saved bookings"}
        </p>

        <button
          type="button"
          onClick={() => setConfirmClearAll(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-cocoa transition-colors hover:border-destructive/40 hover:text-destructive"
        >
          <Trash2 className="size-3.5" />
          Clear All
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {bookings.map((booking) => (
          <article
            key={booking.id}
            className="flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-5 shadow-xs"
          >
            <div className="flex items-start gap-4">
              <Link
                href={`/services/${booking.service.slug}`}
                className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-sand"
              >
                <Image
                  src={booking.service.image}
                  alt={booking.service.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </Link>

              <div className="flex-1 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/services/${booking.service.slug}`}
                    className="font-heading text-2xl font-semibold leading-tight text-espresso transition-colors hover:text-terracotta"
                  >
                    {booking.service.name}
                  </Link>
                  <span className="shrink-0 font-heading text-xl font-semibold text-espresso">
                    {formatPrice(booking.service.price)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <span className="rounded-full bg-terracotta-light px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-terracotta-dark uppercase">
                    Confirmed
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Ref: {booking.id}
                  </span>
                </div>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-3 rounded-2xl bg-sand/55 p-3.5 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-espresso">
                <Calendar className="size-4 shrink-0 text-terracotta" />
                <span>{formatDisplayDate(booking.date)}</span>
              </div>
              <div className="flex items-center gap-2 text-espresso">
                <Clock className="size-4 shrink-0 text-terracotta" />
                <span>
                  {booking.timeSlot} ({booking.service.duration})
                </span>
              </div>
              <div className="flex items-center gap-2 text-cocoa">
                <UserRound className="size-4 shrink-0 text-terracotta" />
                <span className="truncate">{booking.customerName}</span>
              </div>
              <div className="flex items-center gap-2 text-cocoa">
                <Phone className="size-4 shrink-0 text-terracotta" />
                <span className="truncate">{booking.phone}</span>
              </div>
            </dl>

            {booking.notes && (
              <p className="text-xs leading-relaxed text-muted-foreground">
                Note: {booking.notes}
              </p>
            )}

            <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/60 pt-3">
              <Link
                href={`/book/${booking.service.slug}`}
                className="text-xs font-semibold text-terracotta transition-colors hover:text-terracotta-dark sm:text-sm"
              >
                Book Again
              </Link>
              <button
                type="button"
                onClick={() => setPendingDelete(booking)}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-sand hover:text-destructive"
              >
                <Trash2 className="size-3.5" />
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Confirm single booking removal */}
      <ConfirmDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
        title="Remove this booking?"
        description={
          pendingDelete
            ? `Are you sure you want to remove "${pendingDelete.service.name}" scheduled for ${formatDisplayDate(pendingDelete.date)} at ${pendingDelete.timeSlot}?`
            : ""
        }
        confirmLabel="Remove Booking"
        cancelLabel="Keep Booking"
        onConfirm={() => {
          if (pendingDelete) {
            removeBooking(pendingDelete.id);
            setPendingDelete(null);
          }
        }}
      />

      {/* Confirm clear all bookings */}
      <ConfirmDialog
        open={confirmClearAll}
        onOpenChange={setConfirmClearAll}
        title="Clear all bookings?"
        description="This will remove all saved appointments from your bookings list. This action cannot be undone."
        confirmLabel="Clear All"
        cancelLabel="Cancel"
        onConfirm={clearBookings}
      />
    </div>
  );
}
