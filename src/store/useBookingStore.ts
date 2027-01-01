"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { BookingRecord } from "@/types";

interface BookingState {
  bookings: BookingRecord[];
  addBooking: (booking: BookingRecord) => void;
  removeBooking: (id: string) => void;
  clearBookings: () => void;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      bookings: [],

      addBooking: (booking) =>
        set((state) => ({
          bookings: [booking, ...state.bookings],
        })),

      removeBooking: (id) =>
        set((state) => ({
          bookings: state.bookings.filter((item) => item.id !== id),
        })),

      clearBookings: () => set({ bookings: [] }),
    }),
    {
      name: "beauty-bookings",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
