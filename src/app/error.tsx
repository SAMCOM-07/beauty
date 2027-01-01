"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, RotateCcw } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[65vh] items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg rounded-3xl border border-border bg-card p-8 text-center shadow-xs sm:p-10">
        <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertCircle className="size-7" aria-hidden="true" />
        </div>

        <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
          Something Went Wrong
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold text-espresso sm:text-5xl">
          We Hit a Small Snag
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          An unexpected error occurred while loading this page. Please try again
          or return to the homepage.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-terracotta px-6 text-sm font-medium text-white transition-colors hover:bg-terracotta-dark"
          >
            <RotateCcw className="size-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-cream px-6 text-sm font-medium text-espresso transition-colors hover:bg-sand"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
