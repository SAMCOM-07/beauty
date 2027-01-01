import type { Metadata } from "next";
import { ServiceDirectory } from "@/components/services/ServiceDirectory";

export const metadata: Metadata = {
  title: "Services & Treatments",
  description:
    "Explore hairdressing, spa treatments, makeup artistry, and nail care with transparent pricing in Nigerian Naira (₦) and durations.",
};

export default function ServicesPage() {
  return <ServiceDirectory />;
}
