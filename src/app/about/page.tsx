import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, HeartHandshake, Leaf, Sparkles } from "lucide-react";
import { brand } from "@/data/brand";
import { PageHeader } from "@/components/shared/PageHeader";
import { AboutStatsSection } from "@/components/home/AboutStatsSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${brand.name} — our philosophy, curated beauty essentials, and calm studio approach to everyday self-care.`,
};

const pillars = [
  {
    icon: Leaf,
    title: "Mindful Formulations",
    description:
      "Every serum, scent, and treatment product is chosen for comfort, gentle efficacy, and everyday wearability.",
  },
  {
    icon: Sparkles,
    title: "Elevated Craft",
    description:
      "From lace wig installs to deep hydration facials, our specialists focus on calm precision and natural finishes.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Hospitality",
    description:
      "We believe beauty care should feel unhurried, welcoming, and tailored to what makes you feel most confident.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={`About ${brand.name}`}
        title="Thoughtful Beauty, Made Personal"
        description="A calm space for curated fragrances, silky hair, mindful skincare, and restorative salon care."
        backgroundImage="/images/spa-1.avif"
        imageAlt={`${brand.name} spa and skincare studio`}
      />

      <AboutStatsSection />

      {/* Brand Story & Philosophy */}
      <section className="border-t border-border/70 bg-card/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
              Our Philosophy
            </p>
            <h2 className="font-heading text-4xl font-semibold leading-tight text-espresso sm:text-5xl">
              Crafted for Everyday Radiance
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {brand.name} brings together a curated beauty shop and a serene
              salon studio under one roof — making it effortless to care for
              your skin, hair, and signature scent at your own pace.
            </p>
          </Reveal>

          <StaggerGrid className="grid gap-5 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-xs">
                    <div className="flex size-11 items-center justify-center rounded-full bg-terracotta-light text-terracotta-dark">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-2xl font-semibold text-espresso">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <WhyChooseUsSection />

      <TestimonialsSection />

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-border bg-sand/70 px-6 py-12 text-center sm:px-10 lg:flex-row lg:text-left">
            <div className="max-w-xl space-y-2">
              <h2 className="font-heading text-3xl font-semibold text-espresso sm:text-4xl">
                Ready to refresh your beauty routine?
              </h2>
              <p className="text-sm text-muted-foreground sm:text-base">
                Browse our curated product collection or explore our salon and
                spa treatments.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-terracotta-dark"
              >
                Shop Collection
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-espresso transition-colors duration-200 hover:bg-sand"
              >
                <Calendar className="size-4 text-terracotta" />
                Explore Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
