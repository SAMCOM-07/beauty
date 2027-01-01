import Image from "next/image";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  backgroundImage?: string;
  imageAlt?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  backgroundImage,
  imageAlt,
  className,
  children,
}: PageHeaderProps) {
  const hasImage = Boolean(backgroundImage);

  return (
    <section
      className={cn(
        "relative flex overflow-hidden border-b border-border/70",
        hasImage
          ? "h-[240px] items-center bg-[#3a281d] text-cream sm:h-[280px] lg:h-[350px]"
          : "bg-sand/50 py-12 text-espresso sm:py-16",
        className
      )}
    >
      {backgroundImage && (
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt={imageAlt ?? title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_25%]"
          />
          {/* Soft, warm, humane gradient scrim */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#261910]/85 via-[#2e1e13]/58 to-[#261910]/25"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#261910]/65 via-transparent to-[#261910]/20"
            aria-hidden="true"
          />
        </div>
      )}

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2.5 sm:space-y-3">
          {eyebrow && (
            <p
              className={cn(
                "text-[11px] font-semibold tracking-[0.2em] uppercase sm:text-xs",
                hasImage ? "text-terracotta-light" : "text-terracotta"
              )}
            >
              {eyebrow}
            </p>
          )}
          <h1
            className={cn(
              "font-heading text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl",
              hasImage ? "text-cream" : "text-espresso"
            )}
          >
            {title}
          </h1>
          {description && (
            <p
              className={cn(
                "line-clamp-2 max-w-xl text-sm leading-relaxed sm:text-base",
                hasImage ? "text-cream/85" : "text-muted-foreground"
              )}
            >
              {description}
            </p>
          )}
        </div>
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
