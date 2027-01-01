"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Star } from "lucide-react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      id="hero-section"
      className="relative overflow-hidden lg:h-174 bg-[#4a2e16] text-cream"
    >
      {/* Background portrait image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-image.avif"
          alt="Radiant skincare portrait in a warm studio setting"
          fill
          priority
          sizes="100vw"
          className="object-cover h-full object-[50%_15%] sm:object-[50%_18%] lg:object-[center_12%]"
        />
        {/* Responsive warm gradient scrims for readable text without dimming the portrait */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#24160b]/80 via-[#24160b]/40 to-[#24160b]/10 lg:via-[#24160b]/15 lg:to-transparent"
          aria-hidden="true"
        />
        {/* <div
          className="absolute inset-0 hidden bg-gradient-to-r from-[#24160b]/80 via-[#24160b]/25 to-transparent lg:block"
          aria-hidden="true"
        /> */}
      </div>

      {/* Subtle decorative corner brackets */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-hidden="true"
      >
        <div className="absolute top-24 left-34 hidden h-24 w-24 border-t-2 border-l-2 border-cream/55 lg:block" />
        <div className="absolute right-34 bottom-58 hidden h-24 w-24 border-r-2 border-b-2 border-cream/55 lg:block" />
      </div>

      <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-end gap-7 px-4 pt-44 pb-8 sm:min-h-[600px] sm:gap-9 sm:px-6 sm:pt-32 sm:pb-12 lg:min-h-[660px] lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:pt-20 lg:pb-14">
        {/* Left copy */}
        <div className="max-w-xl space-y-3.5 sm:space-y-5">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="text-[11px] font-semibold tracking-[0.22em] text-terracotta-light uppercase sm:text-xs"
          >
            Pure Beauty, Real Results
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            className="font-heading text-[2.75rem] font-semibold leading-[0.98] tracking-tight text-cream sm:text-6xl lg:text-7xl"
          >
            Natural Beauty,
            <br />
            Expert Care
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT }}
            className="max-w-md text-sm leading-relaxed text-cream/85 sm:text-base"
          >
            Discover signature perfumes, silky hair &amp; wigs, mindful
            skincare, and restorative salon treatments — all in one curated
            experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT }}
            className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3 sm:pt-2"
          >
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-terracotta-dark sm:px-6 sm:py-3"
            >
              Shop Collection
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-cream/45 bg-cream/12 px-5 py-2.5 text-sm font-medium text-cream backdrop-blur-sm transition-colors duration-200 hover:bg-cream/22 sm:px-6 sm:py-3"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>

        {/* Right floating promo: standalone image beside glass offer card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT }}
          className="w-full sm:w-auto"
        >
          <Link
            href="/services"
            className="group flex w-full items-stretch gap-2.5 sm:w-auto sm:gap-3"
          >
            {/* Standalone rounded thumbnail beside the card */}
            <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-sand shadow-md sm:size-28 lg:size-30">
              <Image
                src="/images/oil-4.avif"
                alt="Featured beauty serum offer"
                fill
                sizes="(max-width: 640px) 96px, (max-width: 1024px) 112px, 120px"
                className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Separate glassmorphic offer card */}
            <div className="flex flex-1 flex-col justify-center gap-1 rounded-2xl border border-cream/25 bg-cream/12 px-4 py-3 backdrop-blur-md transition-colors duration-200 group-hover:bg-cream/22 sm:w-[235px] sm:flex-none sm:px-5 sm:py-4">
              <p className="font-heading text-2xl font-semibold leading-none text-cream sm:text-[1.7rem]">
                40% Off
              </p>
              <p className="text-xs font-medium text-cream/95 sm:text-[13px]">
                Selected Beauty Services
              </p>
              <p className="flex items-center gap-1 pt-0.5 text-[11px] leading-snug text-cream/75">
                <Star className="size-3 shrink-0 fill-amber-400 text-amber-400" />
                4.9 sample rating · Fictional offer
              </p>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
