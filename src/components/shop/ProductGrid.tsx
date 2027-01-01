import { ShoppingBag } from "lucide-react";
import { ProductCard } from "@/components/shared/ProductCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";
import type { Product } from "@/types";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="No products found"
        description="There are no products in this category right now. Browse all available beauty essentials."
        actionLabel="View All Products"
        actionHref="/shop"
      />
    );
  }

  return (
    <StaggerGrid className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <StaggerItem key={product.id}>
          <ProductCard product={product} />
        </StaggerItem>
      ))}
    </StaggerGrid>
  );
}
