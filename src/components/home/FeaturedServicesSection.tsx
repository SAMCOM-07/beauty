import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedServices } from "@/data/services";
import { ServiceCard } from "@/components/shared/ServiceCard";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function FeaturedServicesSection() {
  const featuredServices = getFeaturedServices();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <h2 className="font-heading text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
              Our Beauty Services
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 sm:max-w-xs sm:items-end sm:text-right">
            <p className="text-sm text-muted-foreground">
              From skincare to hair styling, explore tailored salon treatments
              with transparent pricing and durations.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta transition-colors hover:text-terracotta-dark"
            >
              View All Services
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>

        <StaggerGrid className="grid gap-5 md:grid-cols-2">
          {featuredServices.map((service) => (
            <StaggerItem key={service.id}>
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
