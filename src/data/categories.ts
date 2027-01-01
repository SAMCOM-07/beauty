import type {
  Category,
  ProductCategorySlug,
  ServiceCategorySlug,
} from "@/types";

export const productCategories: Category<ProductCategorySlug>[] = [
  {
    slug: "perfumes",
    name: "Perfumes",
    description: "Long-lasting eau de parfum, warm amber oils, and signature mists.",
    image: "/images/body-1.avif",
  },
  {
    slug: "hair",
    name: "Hair & Wigs",
    description: "Silky lace wigs, nourishing hair oils, and everyday styling attachments.",
    image: "/images/hero-image-2.avif",
  },
  {
    slug: "skincare",
    name: "Beauty & Skincare",
    description: "Gentle cleansers, hydrating serums, masks, and barrier creams.",
    image: "/images/oil-5.avif",
  },
];

export const serviceCategories: Category<ServiceCategorySlug>[] = [
  {
    slug: "hairdressing",
    name: "Hairdressing",
    description: "Protective styling, silk presses, wig installs, and conditioning care.",
    image: "/images/hair-dressing-1.avif",
  },
  {
    slug: "spa",
    name: "Spa Treatments",
    description: "Deep hydration facials, lymphatic massage, and calming rituals.",
    image: "/images/oil-3.avif",
  },
  {
    slug: "makeup",
    name: "Makeup",
    description: "Soft glam, editorial looks, and event-ready bridal artistry.",
    image: "/images/beauy-1.avif",
  },
  {
    slug: "nails",
    name: "Nails & Beauty",
    description: "Classic manicures, gel finishes, lash lifts, and brow grooming.",
    image: "/images/skin-care-2.avif",
  },
];
