import type { BrandConfig } from "@/types";

export const brand: BrandConfig = {
  name: "Beauty",
  tagline: "Natural Beauty, Expert Care",
  shortDescription:
    "Curated fragrances, premium hair, skincare essentials, and rejuvenating salon treatments crafted for everyday radiance.",
  demoNotice:
    "Welcome to Beauty — complimentary shipping on curated orders nationwide.",
  currencySymbol: "₦",
  locationLabel: "Flagship Studio",
  address: "14 Sample Blossom Crescent, Victoria Island, Lagos",
  phone: "+234 800 000 0000",
  email: "hello@beauty.example",
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
    { day: "Saturday", time: "10:00 AM – 6:00 PM" },
    { day: "Sunday", time: "12:00 PM – 5:00 PM" },
  ],
  socials: [
    { label: "Instagram", href: "#instagram" },
    { label: "Facebook", href: "#facebook" },
    { label: "TikTok", href: "#tiktok" },
    { label: "YouTube", href: "#youtube" },
  ],
  stats: [
    { value: "30+", label: "Collections" },
    { value: "120+", label: "Curated Items" },
    { value: "95%", label: "Client Satisfaction" },
  ],
  valueProps: [
    {
      title: "Experienced Professionals",
      description: "Skilled stylists and therapists dedicated to refined beauty care.",
    },
    {
      title: "Hygienic Environment",
      description: "Clean tools, fresh linens, and thoughtful sanitation every visit.",
    },
    {
      title: "Personalized Care",
      description: "Routines and treatments tailored to your skin, hair, and style.",
    },
    {
      title: "Accessible Luxury",
      description: "Premium formulations and salon service without compromise.",
    },
  ],
  testimonials: [
    {
      name: "Amaka Okafor",
      role: "Sample Review — Skincare",
      quote:
        "My skin felt calm and luminous right after the hydrating facial. The studio atmosphere is peaceful and effortless.",
      isFictional: true,
    },
    {
      name: "Zainab Bello",
      role: "Sample Review — Fragrance",
      quote:
        "Warm Amber Eau de Parfum lasts all day without being overpowering. Packaging and delivery experience feel thoughtful.",
      isFictional: true,
    },
    {
      name: "Tolu Adeyemi",
      role: "Sample Review — Hair & Makeup",
      quote:
        "Booked a blowout and soft glam for a weekend event. Everything ran smoothly from selection to confirmation.",
      isFictional: true,
    },
  ],
  sampleTimeSlots: [
    "9:30 AM",
    "11:00 AM",
    "12:30 PM",
    "2:00 PM",
    "3:30 PM",
    "5:00 PM",
  ],
};
