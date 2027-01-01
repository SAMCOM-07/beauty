import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/data/posts";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function BlogSection() {
  const featuredPosts = blogPosts.slice(0, 4);

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <h2 className="font-heading text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
              Beauty Tips &amp; Care Insights
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
              Stay updated with expert advice, fragrance pairings, and skincare
              routines for glowing results.
            </p>
          </div>
        </Reveal>

        <StaggerGrid className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {featuredPosts.map((post) => (
            <StaggerItem key={post.id}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full items-center gap-4 rounded-2xl borde border-border/80 bg- p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:shadow-md sm:gap-5 sm:p-4"
              >
                <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-sand sm:h-28 sm:w-36">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 112px, 144px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-1.5">
                  <p className="text-[11px] font-medium text-muted-foreground sm:text-xs">
                    {post.date} · {post.author}
                  </p>
                  <h3 className="line-clamp-2 font-heading text-lg font-semibold leading-snug text-espresso transition-colors group-hover:text-terracotta sm:text-xl">
                    {post.title}
                  </h3>
                  <span className="mt-1 inline-flex w-fit items-center gap-1 text-xs font-semibold text-terracotta transition-colors group-hover:text-terracotta-dark sm:text-sm">
                    Read More
                    <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-terracotta-dark"
          >
            View All Blogs
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
