"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { serviceCategories } from "@/data/categories";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import type { ServiceCategorySlug } from "@/types";
import { PageHeader } from "@/components/shared/PageHeader";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

export function ServiceDirectory() {
  const [activeCategory, setActiveCategory] = useState<
    ServiceCategorySlug | "all"
  >("all");

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((service) => service.category === activeCategory);

  const activeCategoryData =
    activeCategory === "all"
      ? null
      : serviceCategories.find((c) => c.slug === activeCategory);

  const bannerImage = activeCategoryData?.image ?? "/images/oil-3.avif";

  const getPillClasses = (isActive: boolean) =>
    cn(
      "rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm",
      isActive
        ? "bg-espresso text-cream"
        : "border border-border bg-card text-espresso hover:border-terracotta hover:text-terracotta"
    );

  return (
    <>
      <PageHeader
        eyebrow="Beauty Salon & Spa"
        title={
          activeCategoryData ? activeCategoryData.name : "Our Beauty Services"
        }
        description={
          activeCategoryData
            ? activeCategoryData.description
            : "Thoughtful hairdressing, facials, makeup, and nail care tailored to help you feel relaxed and radiant."
        }
        backgroundImage={bannerImage}
        imageAlt={activeCategoryData?.name ?? "Beauty spa and salon treatments"}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 border-b border-border/70 pb-5 lg:flex-row lg:items-center lg:justify-between">
            <nav
              aria-label="Service categories"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={getPillClasses(activeCategory === "all")}
              >
                All Services
              </button>

              {serviceCategories.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => setActiveCategory(category.slug)}
                  className={getPillClasses(activeCategory === category.slug)}
                >
                  {category.name}
                </button>
              ))}
            </nav>

            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-espresso">
                {filteredServices.length}
              </span>{" "}
              {filteredServices.length === 1 ? "service" : "services"}
              {activeCategoryData ? (
                <>
                  {" "}
                  in{" "}
                  <span className="font-medium text-espresso">
                    {activeCategoryData.name}
                  </span>
                </>
              ) : null}
            </p>
          </div>

          {filteredServices.length === 0 ? (
            <EmptyState
              icon={Sparkles}
              title="No services found"
              description="There are no services listed under this category right now. Explore all available salon and spa treatments."
              actionLabel="View All Services"
              actionHref="/services"
            />
          ) : (
            <StaggerGrid
              key={activeCategory}
              className="grid gap-5 md:grid-cols-2"
            >
              {filteredServices.map((service) => (
                <StaggerItem key={service.id}>
                  <ServiceCard service={service} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>
    </>
  );
}
