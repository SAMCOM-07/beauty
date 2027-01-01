import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { brand } from "@/data/brand";
import { PageHeader } from "@/components/shared/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${brand.name} for product inquiries, skincare guidance, or salon appointments.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Us"
        description="Have a question about our fragrances, hair collection, or studio treatments? We would love to hear from you."
        backgroundImage="/images/body-1.avif"
        imageAlt={`Contact ${brand.name}`}
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-12 lg:px-8">
          {/* Contact Details & Hours */}
          <Reveal className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
                {brand.locationLabel}
              </p>
              <h2 className="font-heading text-3xl font-semibold text-espresso sm:text-4xl">
                Visit or Reach Our Studio
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Stop by during opening hours or send a note using the enquiry
                form.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-border bg-sand/55 p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-terracotta shadow-xs">
                  <MapPin className="size-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-cocoa uppercase">
                    Address
                  </p>
                  <p className="mt-0.5 text-sm text-espresso">{brand.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-terracotta shadow-xs">
                  <Phone className="size-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-cocoa uppercase">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm text-espresso">{brand.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-terracotta shadow-xs">
                  <Mail className="size-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-cocoa uppercase">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm text-espresso">{brand.email}</p>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="rounded-3xl border border-border bg-card p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <Clock className="size-4 text-terracotta" aria-hidden="true" />
                <h3 className="font-heading text-xl font-semibold text-espresso">
                  Opening Hours
                </h3>
              </div>
              <dl className="divide-y divide-border/70 text-sm">
                {brand.hours.map((entry) => (
                  <div
                    key={entry.day}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <dt className="text-muted-foreground">{entry.day}</dt>
                    <dd className="font-medium text-espresso">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta transition-colors hover:text-terracotta-dark"
            >
              Looking to book a treatment? Explore Services
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>

          {/* Enquiry Form */}
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
