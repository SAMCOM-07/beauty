import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { brand } from "@/data/brand";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function WhyChooseUsSection() {
  const leftProps = brand.valueProps.slice(0, 2);
  const rightProps = brand.valueProps.slice(2, 4);

  return (
    <section className="border-y border-border/70 bg-sand/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-xl text-center">
          <h2 className="font-heading text-4xl font-semibold leading-[1.05] text-espresso sm:text-5xl">
            Expert care with premium personalized beauty
          </h2>
        </Reveal>

        <div className="grid items-center gap-8 lg:grid-cols-[1fr_320px_1fr] lg:gap-6">
          {/* Left floating cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
            {leftProps.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="flex items-center gap-3.5 rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
                  <CheckCircle2 className="size-5 shrink-0 text-terracotta" />
                  <div className="space-y-1">
                    <h3 className="font-heading text-xl font-semibold text-espresso">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Central oval/arch image matching reference mockup */}
          <Reveal
            delay={0.12}
            className="mx-auto w-full max-w-[280px] sm:max-w-[320px]"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[999px] border-4 border-card bg-sand shadow-md">
              <Image
                src="/images/skin-care-2.avif"
                alt="Personalized skincare consultation"
                fill
                sizes="(max-width: 640px) 280px, 320px"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Right floating cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
            {rightProps.map((item, idx) => (
              <Reveal key={item.title} delay={(idx + 2) * 0.08}>
                <div className="flex items-center gap-3.5 rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
                  <CheckCircle2 className="size-5 shrink-0 text-terracotta" />
                  <div className="space-y-1">
                    <h3 className="font-heading text-xl font-semibold text-espresso">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
