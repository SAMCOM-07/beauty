import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productCategories } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { PageHeader } from "@/components/shared/PageHeader";
import { CategoryFilter } from "@/components/shop/CategoryFilter";
import { ProductGrid } from "@/components/shop/ProductGrid";
import type { ProductCategorySlug } from "@/types";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return productCategories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const matched = productCategories.find((c) => c.slug === category);

  if (!matched) {
    return { title: "Category Not Found" };
  }

  return {
    title: matched.name,
    description: matched.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const matched = productCategories.find((c) => c.slug === category);

  if (!matched) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(
    matched.slug as ProductCategorySlug
  );

  return (
    <>
      <PageHeader
        eyebrow="Beauty Shop"
        title={matched.name}
        description={matched.description}
        backgroundImage={matched.image}
        imageAlt={`${matched.name} collection`}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <CategoryFilter activeCategory={matched.slug} />
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-espresso">
                {categoryProducts.length}
              </span>{" "}
              {categoryProducts.length === 1 ? "product" : "products"} in{" "}
              <span className="font-medium text-espresso">{matched.name}</span>
            </p>
          </div>

          <ProductGrid products={categoryProducts} />
        </div>
      </section>
    </>
  );
}
