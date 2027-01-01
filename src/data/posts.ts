import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    id: "post-01",
    slug: "daily-skincare-tips-for-natural-glow",
    title: "Discover simple skincare tips for a healthy natural daily glow",
    excerpt:
      "Build a gentle morning and evening routine focused on hydration, barrier support, and lasting radiance.",
    date: "12 June, 2026",
    author: "By Beauty Editorial",
    readTime: "3 min read",
    image: "/images/skin-care-3.avif",
    content: [
      "A glowing complexion starts with consistency rather than a crowded shelf. Begin each morning with a gentle cleanse to refresh the skin without stripping away its natural oils.",
      "Layer a hydrating serum while your skin is still slightly damp, then seal in moisture with a lightweight cream. Finish with broad-spectrum sun protection every single day.",
      "At night, take an extra minute to massage your moisturizer in upward strokes to encourage circulation and unwind before rest.",
    ],
  },
  {
    id: "post-02",
    slug: "routines-for-fresh-clear-radiant-skin",
    title: "Learn simple routines for fresh, clear, and radiant skin",
    excerpt:
      "How weekly clarifying masks and calming facial massage work together to restore balance.",
    date: "08 June, 2026",
    author: "By Nabila Karim",
    readTime: "4 min read",
    image: "/images/spa-1.avif",
    content: [
      "Environmental buildup and stress can leave skin looking dull. Setting aside one evening a week for a soothing clay mask helps draw out impurities while keeping texture soft.",
      "Follow any clarifying treatment with generous hydration — soothing eye patches and a nourishing serum help restore bounce immediately.",
      "Listen to your skin throughout the month and adjust how often you exfoliate so your barrier stays calm and resilient.",
    ],
  },
  {
    id: "post-03",
    slug: "fragrance-layering-for-all-day-scent",
    title: "Explore beauty rituals that enhance confidence and self-care",
    excerpt:
      "Pair body mists, perfume oils, and signature scents for a refined fragrance trail that lasts.",
    date: "02 June, 2026",
    author: "By Teniola Ojo",
    readTime: "3 min read",
    image: "/images/oil-5.avif",
    content: [
      "Applying scent onto moisturized skin helps fragrance notes linger much longer throughout the day. Start with a soft body mist or unscented lotion right after your shower.",
      "Dab a concentrated perfume oil onto pulse points such as your wrists and collarbone, then finish with a light spray of your favorite eau de parfum.",
      "This layered approach creates a warm, personal scent that unfolds gently from morning through evening.",
    ],
  },
  {
    id: "post-04",
    slug: "quick-daily-habits-for-glowing-skin",
    title: "Get quick tips for glowing skin with easy daily care habits",
    excerpt:
      "Small lifestyle and beauty habits that keep your skin and hair looking effortlessly refreshed.",
    date: "27 May, 2026",
    author: "By Beauty Editorial",
    readTime: "2 min read",
    image: "/images/skin-care-4.avif",
    content: [
      "Hydration, restful sleep, and gentle cleansing form the foundation of every lasting beauty ritual. Keep a clean towel dedicated only to your face to minimize irritation.",
      "Swap harsh scrubbing for light, mindful application, and give new serums a few weeks to show their full benefits before changing your routine.",
      "Even five calm minutes in front of the mirror each morning can turn everyday skincare into a grounding ritual.",
    ],
  },
  {
    id: "post-05",
    slug: "how-to-care-for-lace-wigs-at-home",
    title: "Simple tips to keep your lace wig silky, soft, and long-lasting",
    excerpt:
      "Gentle cleansing, low-heat styling, and smart storage habits that preserve natural shine and lace integrity.",
    date: "21 May, 2026",
    author: "By Damilola Ade",
    readTime: "4 min read",
    image: "/images/hero-image.avif",
    content: [
      "Quality lace wigs stay gorgeous for much longer with a calm, low-manipulation routine. Detangle gently from the ends upward using a wide-tooth comb before every wash.",
      "Cleanse with lukewarm water and a sulfate-free shampoo, taking care not to rub the lace knots harshly. Follow with a nourishing conditioner and let the unit air-dry on a breathable stand.",
      "When styling with heat, always mist a lightweight protectant first and store your wig in a satin bag between wears to prevent tangling and frizz.",
    ],
  },
  {
    id: "post-06",
    slug: "protective-styling-scalp-care-guide",
    title: "Protective styling secrets for a healthy, calm, and nourished scalp",
    excerpt:
      "Keep braids and twists comfortable and fresh from installation day to takedown with simple scalp care.",
    date: "14 May, 2026",
    author: "By Damilola Ade",
    readTime: "3 min read",
    image: "/images/hair-dressing-1.avif",
    content: [
      "The best protective style feels weightless and tension-free from the very first day. If your edges feel tight, always ask your stylist to loosen the parting before continuing.",
      "Mist your scalp lightly with soothing rosewater or a hydrating spray every few days, and massage a few drops of lightweight botanical oil to prevent dryness.",
      "Tie your hair down with a satin scarf at night to keep braids neat and retain moisture for weeks.",
    ],
  },
  {
    id: "post-07",
    slug: "make-your-gel-manicure-last-longer",
    title: "Everyday habits that help your gel manicure stay glossy longer",
    excerpt:
      "Protect shine and avoid early chipping with effortless cuticle and hand-care routines.",
    date: "05 May, 2026",
    author: "By Sade Balogun",
    readTime: "2 min read",
    image: "/images/beauy-1.avif",
    content: [
      "A salon-fresh gel manicure looks effortless when you protect your nails during everyday chores. Slip on gloves when washing dishes or using strong household cleansers.",
      "Apply a drop of nourishing cuticle oil before bed to keep both the nail plate and surrounding skin supple, reducing the chance of peeling edges.",
      "Avoid using your nails as tools to open packages — that small habit alone can add an extra week of glossy wear.",
    ],
  },
  {
    id: "post-08",
    slug: "choosing-the-right-serum-for-your-skin",
    title: "How to choose the right daily serum for your skin type and goals",
    excerpt:
      "Match hydration, brightening, and soothing formulas to what your complexion needs right now.",
    date: "29 April, 2026",
    author: "By Nabila Karim",
    readTime: "4 min read",
    image: "/images/oil-6.avif",
    content: [
      "Choosing a serum becomes easy once you focus on one clear goal at a time. Look for vitamin-rich brightening blends if your skin feels tired or uneven.",
      "Dry or wind-stressed skin responds beautifully to humectant serums applied onto slightly damp skin, while sensitive skin thrives on calm, fragrance-free formulas.",
      "Introduce one new treatment at a time and apply it consistently morning or evening for at least three weeks to judge real results.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
