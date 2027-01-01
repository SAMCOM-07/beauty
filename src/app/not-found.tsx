import Link from "next/link";
import { ArrowRight, Flower2 } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg rounded-3xl border border-border bg-card p-8 text-center shadow-xs sm:p-12">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-terracotta-light text-terracotta-dark">
          <Flower2 className="size-6" aria-hidden="true" />
        </div>

        <p className="font-heading text-7xl font-semibold leading-none tracking-tight text-terracotta sm:text-8xl">
          404
        </p>
        <h1 className="mt-3 font-heading text-3xl font-semibold text-espresso sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          The page you are looking for may have been moved or no longer exists.
          Explore our beauty essentials or return home.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-terracotta px-6 text-sm font-medium text-white transition-colors hover:bg-terracotta-dark"
          >
            Back to Home
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/shop"
            className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-cream px-6 text-sm font-medium text-espresso transition-colors hover:bg-sand"
          >
            Browse Shop
          </Link>
        </div>
      </div>
    </section>
  );
}
