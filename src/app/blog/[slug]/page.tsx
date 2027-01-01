import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronRight, Clock } from "lucide-react";
import { blogPosts, getPostBySlug } from "@/data/posts";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((item) => item.id !== post.id)
    .slice(0, 2);

  return (
    <>
      {/* Breadcrumb bar */}
      <div className="border-b border-border/70 bg-sand/40">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-1.5 px-4 py-3 text-xs text-muted-foreground sm:px-6 lg:px-8">
          <Link href="/" className="transition-colors hover:text-terracotta">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <Link
            href="/blog"
            className="transition-colors hover:text-terracotta"
          >
            Blog
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="truncate font-medium text-espresso">
            {post.title}
          </span>
        </div>
      </div>

      {/* Article */}
      <article className="py-10 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.author}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5 text-terracotta" />
                {post.readTime}
              </span>
            </div>

            <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-espresso sm:text-5xl">
              {post.title}
            </h1>

            <p className="text-base leading-relaxed text-cocoa sm:text-lg">
              {post.excerpt}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="my-8 sm:my-10">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border bg-sand">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal
            delay={0.12}
            className="space-y-5 text-base leading-relaxed text-espresso/90 sm:text-[17px]"
          >
            {post.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </Reveal>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-cocoa transition-colors hover:text-terracotta"
            >
              <ArrowLeft className="size-4" />
              Back to All Articles
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-dark"
            >
              Shop Featured Essentials
            </Link>
          </div>
        </div>
      </article>

      {/* Related articles */}
      <section className="border-t border-border/70 bg-sand/40 py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-heading text-3xl font-semibold text-espresso sm:text-4xl">
              More from the Journal
            </h2>
            <Link
              href="/blog"
              className="text-sm font-semibold text-terracotta transition-colors hover:text-terracotta-dark"
            >
              View All
            </Link>
          </Reveal>

          <StaggerGrid className="grid gap-5 sm:grid-cols-2">
            {relatedPosts.map((item) => (
              <StaggerItem key={item.id}>
                <Link
                  href={`/blog/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 420px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <p className="text-xs text-muted-foreground">
                      {item.date} · {item.readTime}
                    </p>
                    <h3 className="font-heading text-xl font-semibold leading-snug text-espresso transition-colors group-hover:text-terracotta">
                      {item.title}
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-semibold text-terracotta">
                      Read More
                      <ArrowUpRight className="size-3.5" />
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
