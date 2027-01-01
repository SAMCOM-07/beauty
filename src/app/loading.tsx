import { Flower2 } from "lucide-react";

export default function Loading() {
  return (
    <section
      aria-live="polite"
      aria-busy="true"
      className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center"
    >
      <div className="relative flex size-16 items-center justify-center">
        <span
          className="absolute inset-0 animate-spin rounded-full border-2 border-sand-dark border-t-terracotta"
          aria-hidden="true"
        />
        <Flower2 className="size-6 text-terracotta" aria-hidden="true" />
      </div>
      <p className="mt-5 font-heading text-xl font-semibold tracking-wide text-espresso">
        Loading...
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        Preparing your beauty experience.
      </p>
    </section>
  );
}
