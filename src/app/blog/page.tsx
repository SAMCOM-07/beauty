import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { blogPosts } from "@/data/posts";
import { PageHeader } from "@/components/shared/PageHeader";
import { StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Beauty Tips & Blog",
  description:
    "Explore skincare routines, fragrance layering guides, hair care tips, and daily self-care rituals from Beauty.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Journal"
        title="Beauty Tips & Care Insights"
        description="Practical routines, ingredient insights, and everyday self-care advice crafted by our specialists."
        backgroundImage="/images/skin-care-4.avif"
        imageAlt="Skincare routine and beauty journal"
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:gap-8">
            {blogPosts.map((post) => (
              <StaggerItem key={post.id}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 600px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.author}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5 text-terracotta" />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="font-heading text-2xl font-semibold leading-snug text-espresso transition-colors group-hover:text-terracotta sm:text-3xl">
                      {post.title}
                    </h2>

                    <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-terracotta transition-colors group-hover:text-terracotta-dark">
                      Read Article
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
