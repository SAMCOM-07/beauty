import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { brand } from "@/data/brand";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function AboutStatsSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left photo collage */}
        <Reveal className="grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-3xl bg-sand">
              <Image
                src="/images/spa-1.avif"
                alt="Relaxing facial spa treatment"
                fill
                sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 25vw, 300px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3.2] overflow-hidden rounded-3xl bg-sand">
              <Image
                src="/images/skin-care-3.avif"
                alt="Gold under-eye skincare ritual"
                fill
                sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 25vw, 300px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-4 pt-6 sm:pt-10">
            <div className="relative aspect-[4/3.2] overflow-hidden rounded-3xl bg-sand">
              <Image
                src="/images/beauy-1.avif"
                alt="Glowing complexion after skincare care"
                fill
                sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 25vw, 300px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-3xl bg-sand">
              <Image
                src="/images/skin-care-4.avif"
                alt="Self-care mirror routine"
                fill
                sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 25vw, 300px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Right copy & stats strip */}
        <Reveal delay={0.1} className="space-y-6">
          <div className="space-y-4">
            <h2 className="font-heading text-4xl font-semibold leading-[1.05] text-espresso sm:text-5xl">
              We Use Only Premium Beauty Products
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              Indulge in thoughtful beauty essentials and restorative treatments
              designed to nourish your skin, elevate your hair, and enhance your
              natural glow every day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-terracotta-dark"
            >
              Our Services
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-2.5 text-sm font-medium text-espresso transition-colors duration-200 hover:bg-sand"
            >
              About {brand.name}
            </Link>
          </div>

          {/* Stats strip matching mockup */}
          <div className="grid grid-cols-3 gap-4 rounded-2xl border border-border bg-sand/70 p-5 sm:p-6">
            {brand.stats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="font-heading text-3xl font-semibold text-espresso sm:text-4xl">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
