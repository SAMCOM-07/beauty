import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-border bg-card px-6 py-16 text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-sand text-terracotta">
        <Icon className="size-7" />
      </div>
      <h2 className="font-heading text-2xl font-semibold text-espresso">
        {title}
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {description}
      </p>
      <Link
        href={actionHref}
        className="mt-6 inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-dark"
      >
        {actionLabel}
      </Link>
    </div>
  );
}
