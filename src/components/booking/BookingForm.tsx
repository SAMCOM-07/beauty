"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Info,
  UserRound,
} from "lucide-react";
import { brand } from "@/data/brand";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useBookingStore } from "@/store/useBookingStore";
import type { Service } from "@/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function generateBookingId(): string {
  return `BK-${Date.now().toString(36).toUpperCase()}`;
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getTomorrowDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const bookingSchema = z.object({
  date: z
    .string()
    .min(1, "Please select an appointment date.")
    .refine(
      (value) => value >= getTodayDateString(),
      "Please choose today or a future date."
    ),
  timeSlot: z.string().min(1, "Please choose a preferred time slot."),
  customerName: z.string().trim().min(2, "Please enter your full name."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number."),
  notes: z.string().trim().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  service: Service;
}

export function BookingForm({ service }: BookingFormProps) {
  const router = useRouter();
  const addBooking = useBookingStore((state) => state.addBooking);

  const todayStr = getTodayDateString();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      date: getTomorrowDateString(),
      timeSlot: brand.sampleTimeSlots[0] ?? "9:30 AM",
      customerName: "",
      phone: "",
      notes: "",
    },
  });

  const selectedDate = useWatch({ control, name: "date" });
  const selectedTimeSlot = useWatch({ control, name: "timeSlot" });

  function formatDisplayDate(dateStr: string): string {
    if (!dateStr) return "Not selected";
    const parsed = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return dateStr;
    return parsed.toLocaleDateString("en-NG", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function onSubmit(values: BookingFormValues) {
    const id = generateBookingId();

    addBooking({
      id,
      service,
      date: values.date,
      timeSlot: values.timeSlot,
      customerName: values.customerName,
      phone: values.phone,
      notes: values.notes || undefined,
      createdAt: new Date().toISOString(),
    });

    router.push(`/booking/success?id=${encodeURIComponent(id)}`);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_0.9fr] lg:gap-12">
      {/* Booking Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8"
      >
        <div className="space-y-1">
          <h2 className="font-heading text-3xl font-semibold text-espresso">
            Reserve Your Appointment
          </h2>
          <p className="text-sm text-muted-foreground">
            Choose a preferred date and time slot, then share your contact
            details.
          </p>
        </div>

        {/* Date */}
        <div className="space-y-1.5">
          <Label htmlFor="booking-date">Preferred Date</Label>
          <Input
            id="booking-date"
            type="date"
            min={todayStr}
            aria-invalid={Boolean(errors.date)}
            className="h-11 rounded-xl bg-cream/60"
            {...register("date")}
          />
          {errors.date && (
            <p className="text-xs text-destructive">{errors.date.message}</p>
          )}
        </div>

        {/* Time Slot Pills */}
        <div className="space-y-2">
          <Label>Preferred Time Slot</Label>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {brand.sampleTimeSlots.map((slot) => {
              const isSelected = selectedTimeSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() =>
                    setValue("timeSlot", slot, { shouldValidate: true })
                  }
                  className={cn(
                    "inline-flex h-11 items-center justify-center rounded-xl border text-sm font-medium transition-colors duration-200",
                    isSelected
                      ? "border-terracotta bg-terracotta text-white"
                      : "border-border bg-cream/60 text-espresso hover:border-terracotta hover:text-terracotta"
                  )}
                >
                  {slot}
                </button>
              );
            })}
          </div>
          {errors.timeSlot && (
            <p className="text-xs text-destructive">
              {errors.timeSlot.message}
            </p>
          )}
        </div>

        {/* Name & Phone */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="booking-name">Full Name</Label>
            <Input
              id="booking-name"
              placeholder="Amaka Okafor"
              aria-invalid={Boolean(errors.customerName)}
              className="h-11 rounded-xl bg-cream/60"
              {...register("customerName")}
            />
            {errors.customerName && (
              <p className="text-xs text-destructive">
                {errors.customerName.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="booking-phone">Phone Number</Label>
            <Input
              id="booking-phone"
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

        {/* Optional notes */}
        <div className="space-y-1.5">
          <Label htmlFor="booking-notes">
            Notes <span className="text-muted-foreground">(Optional)</span>
          </Label>
          <Textarea
            id="booking-notes"
            rows={3}
            placeholder="Any preferences or special requests for your stylist..."
            className="rounded-xl bg-cream/60"
            {...register("notes")}
          />
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cocoa transition-colors hover:text-terracotta"
          >
            <ArrowLeft className="size-4" />
            Back to Service
          </Link>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-terracotta px-8 text-sm font-medium text-white transition-colors duration-200 hover:bg-terracotta-dark disabled:opacity-60"
          >
            <Calendar className="size-4" />
            Confirm Appointment
          </button>
        </div>
      </form>

      {/* Sticky Booking Summary */}
      <aside className="space-y-4 rounded-3xl border border-border bg-sand/55 p-6 lg:sticky lg:top-24">
        <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
          Booking Summary
        </p>

        <div className="flex items-center gap-4">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-card">
            <Image
              src={service.image}
              alt={service.name}
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
          <div className="space-y-1">
            <h3 className="font-heading text-2xl font-semibold leading-tight text-espresso">
              {service.name}
            </h3>
            <p className="flex items-center gap-1.5 text-xs text-cocoa">
              <UserRound className="size-3.5 text-terracotta" />
              {service.specialist}
            </p>
          </div>
        </div>

        <dl className="divide-y divide-border/70 border-y border-border/70 text-sm">
          <div className="flex items-center justify-between py-3">
            <dt className="flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="size-4 text-terracotta" />
              Date
            </dt>
            <dd className="font-medium text-espresso">
              {formatDisplayDate(selectedDate)}
            </dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="size-4 text-terracotta" />
              Time
            </dt>
            <dd className="font-medium text-espresso">
              {selectedTimeSlot || "Not selected"}
            </dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-muted-foreground">Duration</dt>
            <dd className="font-medium text-espresso">{service.duration}</dd>
          </div>
        </dl>

        <div className="flex items-center justify-between pt-1">
          <span className="text-sm font-medium text-cocoa">Service Total</span>
          <span className="font-heading text-3xl font-semibold text-espresso">
            {formatPrice(service.price)}
          </span>
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-card p-3.5 text-xs leading-relaxed text-cocoa">
          <Info className="mt-0.5 size-4 shrink-0 text-terracotta" />
          <p>
            Time slots shown are sample windows. Your booking will be saved to
            your browser so you can review it anytime under Bookings.
          </p>
        </div>
      </aside>
    </div>
  );
}
