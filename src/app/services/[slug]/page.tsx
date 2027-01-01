import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Info,
  UserRound,
} from "lucide-react";
import { serviceCategories } from "@/data/categories";
import { getServiceBySlug, services } from "@/data/services";
import { formatPrice } from "@/lib/format";
import { ServiceCard } from "@/components/shared/ServiceCard";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.name,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const category = serviceCategories.find((c) => c.slug === service.category);
  const otherServices = services
    .filter((s) => s.id !== service.id)
    .sort((a, b) =>
      a.category === service.category && b.category !== service.category
        ? -1
        : b.category === service.category && a.category !== service.category
          ? 1
          : 0
    )
    .slice(0, 4);

  return (
    <>
      {/* Breadcrumb bar */}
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
          <span className="truncate font-medium text-espresso">
            {service.name}
          </span>
        </div>
      </div>

      {/* Service detail split */}
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Image */}
            <Reveal className="relative aspect-[4/3.6] w-full overflow-hidden rounded-3xl border border-border bg-sand">
              <Image
                src={service.image}
                alt={service.name}
                fill
                sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 50vw, 600px"
                className="object-cover"
              />
            </Reveal>

            {/* Info */}
            <Reveal delay={0.08} className="space-y-6">
              <div className="space-y-3">
                {category && (
                  <span className="inline-flex rounded-full bg-terracotta-light px-3.5 py-1 text-xs font-semibold tracking-wide text-terracotta-dark uppercase">
                    {category.name}
                  </span>
                )}

                <h1 className="font-heading text-4xl font-semibold leading-tight text-espresso sm:text-5xl">
                  {service.name}
                </h1>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-3.5 py-1 text-xs font-medium tracking-wide text-white uppercase">
                    <Clock className="size-3.5" />
                    {service.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3.5 py-1 text-xs font-medium text-cocoa">
                    <UserRound className="size-3.5 text-terracotta" />
                    {service.specialist}
                  </span>
                </div>
              </div>

              <p className="font-heading text-3xl font-semibold text-espresso sm:text-4xl">
                {formatPrice(service.price)}
              </p>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {service.description}
              </p>

              {/* Highlights */}
              <div className="border-y border-border/70 py-5">
                <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-cocoa uppercase">
                  What&apos;s Included
                </p>
                <ul className="space-y-2.5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-espresso/90"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-terracotta" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary CTA */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/book/${service.slug}`}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-terracotta px-6 text-sm font-medium text-white transition-colors duration-200 hover:bg-terracotta-dark"
                >
                  <Calendar className="size-4" />
                  Book This Service
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              {/* Studio notice */}
              <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-sand/60 p-4 text-xs leading-relaxed text-cocoa">
                <Info className="mt-0.5 size-4 shrink-0 text-terracotta" />
                <p>
                  Select your preferred date and time slot on the next step to
                  complete your appointment request.
                </p>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cocoa transition-colors hover:text-terracotta"
              >
                <ArrowLeft className="size-4" />
                Back to All Services
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="border-t border-border/70 bg-sand/40 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-heading text-3xl font-semibold text-espresso sm:text-4xl">
              Explore More Services
            </h2>
            <Link
              href="/services"
              className="text-sm font-semibold text-terracotta transition-colors hover:text-terracotta-dark"
            >
              View All
            </Link>
          </Reveal>

          <StaggerGrid className="grid gap-5 md:grid-cols-2">
            {otherServices.map((other) => (
              <StaggerItem key={other.id}>
                <ServiceCard service={other} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
