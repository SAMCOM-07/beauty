import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { PageHeader } from "@/components/shared/PageHeader";
import { BookingForm } from "@/components/booking/BookingForm";

interface BookServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: BookServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `Book ${service.name}`,
    description: `Reserve an appointment for ${service.name} (${service.duration}).`,
  };
}

export default async function BookServicePage({ params }: BookServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <div className="border-b border-border/70 bg-sand/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-3 text-xs text-muted-foreground sm:px-6 lg:px-8">
          <Link href="/" className="transition-colors hover:text-terracotta">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <Link
            href="/services"
            className="transition-colors hover:text-terracotta"
          >
            Services
          </Link>
          <ChevronRight className="size-3.5" />
          <Link
            href={`/services/${service.slug}`}
            className="transition-colors hover:text-terracotta"
          >
            {service.name}
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="font-medium text-espresso">Book</span>
        </div>
      </div>

      <PageHeader
        eyebrow="Appointment Request"
        title={`Book ${service.name}`}
        description="Select a date, time window, and share your details to save your appointment."
        backgroundImage={service.image}
        imageAlt={service.name}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BookingForm service={service} />
        </div>
      </section>
    </>
  );
}
