"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function NewsletterCtaSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grid items-center gap-8 overflow-hidden rounded-3xl border border-border bg-card p-4 sm:p-6 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:p-8">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sand">
            <Image
              src="/images/hero-image-2.avif"
              alt="Skincare tips and daily beauty care"
              fill
              sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 46vw, 540px"
              className="object-cover"
            />
          </div>

          <div className="space-y-4 px-2 pb-4 lg:pr-8 lg:pb-0">
            <h2 className="font-heading text-4xl font-semibold leading-tight text-espresso sm:text-5xl">
              Beauty Tips &amp; Care
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Get sample seasonal routines, fragrance pairing ideas, and care
              guides delivered straight to your inbox.
            </p>

            {submitted ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-terracotta-light px-4 py-2.5 text-sm font-medium text-espresso">
                <CheckCircle2 className="size-4 text-terracotta" />
                Thank you for subscribing — your email has been noted.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex max-w-md flex-col gap-2.5 pt-2 sm:flex-row"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="min-h-11 flex-1 rounded-full border border-input bg-cream px-5 text-sm text-espresso outline-none transition-colors placeholder:text-muted-foreground focus:border-terracotta"
                />
                <button
                  type="submit"
                  className="h-11 rounded-full bg-terracotta px-6 text-sm font-medium text-white transition-colors duration-200 hover:bg-terracotta-dark"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
