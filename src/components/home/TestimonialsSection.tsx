import { Quote } from "lucide-react";
import { brand } from "@/data/brand";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function TestimonialsSection() {
  return (
    <section className="border-t border-border/70 bg-sand/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-xl space-y-2 text-center">
          <h2 className="font-heading text-4xl font-semibold text-espresso sm:text-5xl">
            Our Customers Are Saying
          </h2>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Real stories of glow and self-care
          </p>
        </Reveal>

        <StaggerGrid className="grid gap-5 md:grid-cols-3">
          {brand.testimonials.map((item) => (
            <StaggerItem key={item.name}>
              <article className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6 shadow-xs">
                <p className="text-sm leading-relaxed text-espresso/90">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-4">
                  <div>
                    <p className="font-heading text-lg font-semibold leading-tight text-espresso">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.role}</p>
                  </div>
                  <Quote
                    className="size-6 shrink-0 text-terracotta/40"
                    aria-hidden="true"
                  />
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
