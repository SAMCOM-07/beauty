import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { formatPrice } from "@/lib/format";
import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col-reverse justify-between gap-4 overflow-hidden rounded-2xl border border-border bg-card p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:shadow-md sm:flex-row sm:items-center sm:p-5"
    >
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-2xl font-semibold leading-tight text-espresso transition-colors group-hover:text-terracotta">
            {service.name}
          </h3>
          <span className="shrink-0 font-heading text-xl font-semibold text-espresso">
            {formatPrice(service.price)}
          </span>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-3 py-1 text-[11px] font-medium tracking-wide text-white uppercase">
            <Clock className="size-3" />
            {service.duration}
          </span>
          <span className="rounded-full bg-sand px-3 py-1 text-[11px] font-medium text-cocoa">
            {service.specialist}
          </span>
        </div>
      </div>

      <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl bg-sand sm:h-32 sm:w-36">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(max-width: 640px) 100vw, 144px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    </Link>
  );
}
