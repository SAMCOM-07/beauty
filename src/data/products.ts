import type { Product, ProductCategorySlug } from "@/types";

export const products: Product[] = [
  {
    id: "prod-01",
    slug: "radiance-vitamin-serum",
    name: "Radiance Vitamin Serum",
    category: "skincare",
    description:
      "Lightweight brightening serum crafted to revive dull skin, smooth texture, and leave a soft everyday glow.",
    details: [
      "30ml amber dropper bottle",
      "Suitable for normal, dry, and combination skin",
      "Fragrance-free daily formula",
    ],
    image: "/images/oil-1.avif",
    price: 28500,
    rating: 4.9,
    size: "30 ml",
    featured: true,
  },
  {
    id: "prod-02",
    slug: "warm-amber-eau-de-parfum",
    name: "Warm Amber Eau de Parfum",
    category: "perfumes",
    description:
      "An intimate blend of golden amber, soft vanilla, and spiced cedarwood designed to linger from morning to evening.",
    details: [
      "100ml Eau de Parfum spray",
      "Long-lasting warm woody notes",
      "Ideal for daily wear and evening occasions",
    ],
    image: "/images/body-1.avif",
    price: 45000,
    rating: 4.9,
    size: "100 ml",
    featured: true,
  },
  {
    id: "prod-03",
    slug: "gold-hydra-eye-patches",
    name: "Gold Hydra Eye Patches",
    category: "skincare",
    description:
      "Cooling hydrogel under-eye patches infused with soothing botanicals to visibly refresh tired eyes in 15 minutes.",
    details: [
      "30 pairs (60 patches) per jar",
      "Helps reduce puffiness and dryness",
      "Gentle on delicate under-eye skin",
    ],
    image: "/images/skin-care-3.avif",
    price: 16500,
    rating: 4.8,
    size: "60 patches",
    featured: true,
  },
  {
    id: "prod-04",
    slug: "citrus-clay-detox-mask",
    name: "Citrus Clay Detox Mask",
    category: "skincare",
    description:
      "Creamy kaolin mask with brightening citrus extracts that draws out impurities without stripping natural moisture.",
    details: [
      "120g treatment jar",
      "Weekly clarifying ritual",
      "Leaves skin soft and balanced",
    ],
    image: "/images/skin-care-1.avif",
    price: 22000,
    rating: 4.7,
    size: "120 g",
    featured: true,
  },
  {
    id: "prod-05",
    slug: "velvet-oud-body-mist",
    name: "Velvet Oud Body Mist",
    category: "perfumes",
    description:
      "A lighter layering mist pairing soft rosewater with subtle oud and musk for effortless freshness throughout the day.",
    details: [
      "150ml fine mist spray",
      "Pairs well with oil-based perfumes",
      "Non-drying botanical base",
    ],
    image: "/images/oil-7.avif",
    price: 19500,
    rating: 4.8,
    size: "150 ml",
    featured: true,
  },
  {
    id: "prod-06",
    slug: "silk-hd-lace-bob-wig",
    name: "Silk HD Lace Bob Wig",
    category: "hair",
    description:
      "Natural-density straight bob with a pre-plucked HD lace closure for a seamless melt and effortless movement.",
    details: [
      "14-inch length, 180% density",
      "Pre-plucked natural hairline",
      "Heat-safe for light curling or straightening",
    ],
    image: "/images/hero-image.avif",
    price: 145000,
    rating: 4.9,
    size: '14"',
    featured: true,
  },
  {
    id: "prod-07",
    slug: "kinky-curly-bundle-set",
    name: "Kinky Curly Bundle Set",
    category: "hair",
    description:
      "Soft, bouncy virgin curl bundles crafted for full volume, minimal shedding, and easy wash-and-go definition.",
    details: [
      "Set of 3 full bundles (100g each)",
      "Double-drawn weft construction",
      "Soft natural luster",
    ],
    image: "/images/beauy-1.avif",
    price: 98000,
    rating: 4.8,
    size: "3 × 100 g",
  },
  {
    id: "prod-08",
    slug: "botanical-braiding-hair-pack",
    name: "Featherlight Braiding Pack",
    category: "hair",
    description:
      "Pre-stretched, tangle-free braiding hair attachments designed for neat knotless braids, twists, and lightweight comfort.",
    details: [
      "Pre-stretched 26-inch pack",
      "Hot-water setting compatible",
      "Low-itch, smooth fiber finish",
    ],
    image: "/images/hair-dressing-1.avif",
    price: 12500,
    rating: 4.6,
    size: "26\"",
  },
  {
    id: "prod-09",
    slug: "noir-vanilla-perfume-oil",
    name: "Noir Vanilla Perfume Oil",
    category: "perfumes",
    description:
      "Concentrated alcohol-free rollerball oil blending toasted vanilla, jasmine petals, and soft sandalwood.",
    details: [
      "15ml travel-friendly rollerball",
      "Alcohol-free skin-loving oil",
      "Up to 10 hours wear time",
    ],
    image: "/images/oil-5.avif",
    price: 18000,
    rating: 4.7,
    size: "15 ml",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(
  category: ProductCategorySlug
): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
