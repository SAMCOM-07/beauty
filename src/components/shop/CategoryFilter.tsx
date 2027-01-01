import Link from "next/link";
import { productCategories } from "@/data/categories";
import { cn } from "@/lib/utils";
import type { ProductCategorySlug } from "@/types";

interface CategoryFilterProps {
  activeCategory?: ProductCategorySlug | "all";
  variant?: "default" | "onDark";
}

export function CategoryFilter({
  activeCategory = "all",
  variant = "default",
}: CategoryFilterProps) {
  const onDark = variant === "onDark";

  const getClasses = (isActive: boolean) =>
    cn(
      "rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm",
      onDark
        ? isActive
          ? "bg-terracotta text-white"
          : "border border-cream/35 bg-cream/10 text-cream backdrop-blur-sm hover:border-cream/60 hover:bg-cream/20"
        : isActive
          ? "bg-espresso text-cream"
          : "border border-border bg-card text-espresso hover:border-terracotta hover:text-terracotta"
    );

  return (
    <nav
      aria-label="Product categories"
      className="flex flex-wrap items-center gap-2"
    >
      <Link href="/shop" className={getClasses(activeCategory === "all")}>
        All Products
      </Link>

      {productCategories.map((category) => (
        <Link
          key={category.slug}
          href={`/shop/${category.slug}`}
          className={getClasses(activeCategory === category.slug)}
        >
          {category.name}
        </Link>
      ))}
    </nav>
  );
}
