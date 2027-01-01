import type { Service, ServiceCategorySlug } from "@/types";

export const services: Service[] = [
  {
    id: "srv-01",
    slug: "deep-hydration-facial",
    name: "Deep Hydration Facial",
    category: "spa",
    description:
      "Restorative cleansing, gentle exfoliation, and moisture-locking facial massage tailored for luminous, calm skin.",
    image: "/images/spa-1.avif",
    price: 35000,
    duration: "60 MINS",
    specialist: "Nabila Karim",
    highlights: [
      "Custom skin assessment",
      "Steam cleanse & gentle exfoliation",
      "Cooling hydrating mask & massage",
    ],
    featured: true,
  },
  {
    id: "srv-02",
    slug: "signature-hair-styling",
    name: "Signature Hair Styling",
    category: "hairdressing",
    description:
      "Nourishing wash, heat-protected blowout, or custom lace wig install designed for natural movement and lasting hold.",
    image: "/images/hero-image.avif",
    price: 40000,
    duration: "90 MINS",
    specialist: "Damilola Ade",
    highlights: [
      "Scalp cleanse & conditioning steam",
      "Protective blow-dry & styling",
      "Lightweight shine finish",
    ],
    featured: true,
  },
  {
    id: "srv-03",
    slug: "soft-glam-makeup",
    name: "Soft Glam Makeup",
    category: "makeup",
    description:
      "Skin-first makeup artistry featuring seamless complexion prep, soft sculpted eyes, and a refined satin lip.",
    image: "/images/beauy-1.avif",
    price: 30000,
    duration: "60 MINS",
    specialist: "Teniola Ojo",
    highlights: [
      "Hydrating skin prep & primer",
      "Long-wear soft glam finish",
      "Complimentary lash placement",
    ],
    featured: true,
  },
  {
    id: "srv-04",
    slug: "lash-lift-and-brow-care",
    name: "Lash & Brow Ritual",
    category: "nails",
    description:
      "Delicate lash lift paired with clean brow shaping and nourishing tint for effortless everyday definition.",
    image: "/images/skin-care-3.avif",
    price: 25000,
    duration: "50 MINS",
    specialist: "Sade Balogun",
    highlights: [
      "Gentle lash curling & setting",
      "Mapped brow tidy & shaping",
      "Conditioning keratin serum finish",
    ],
    featured: true,
  },
  {
    id: "srv-05",
    slug: "knotless-braids-session",
    name: "Knotless Braids Session",
    category: "hairdressing",
    description:
      "Tension-free parting and neat, lightweight knotless braids styled to your preferred length and volume.",
    image: "/images/hair-dressing-1.avif",
    price: 45000,
    duration: "180 MINS",
    specialist: "Damilola Ade",
    highlights: [
      "Protective, scalp-friendly parting",
      "Hot-water sealed soft ends",
      "Soothing scalp oil finish",
    ],
  },
  {
    id: "srv-06",
    slug: "luxury-gel-manicure",
    name: "Luxury Gel Manicure",
    category: "nails",
    description:
      "Precision cuticle care, gentle shaping, nourishing hand massage, and high-gloss chip-resistant gel polish.",
    image: "/images/skin-care-4.avif",
    price: 18000,
    duration: "45 MINS",
    specialist: "Sade Balogun",
    highlights: [
      "Nail shaping & cuticle tidy",
      "Choice of neutral or seasonal gel shades",
      "Hydrating cuticle oil massage",
    ],
  },
  {
    id: "srv-07",
    slug: "calming-aromatherapy-massage",
    name: "Aromatherapy Body Ritual",
    category: "spa",
    description:
      "Full-body tension release using warm botanical oils in a serene, softly lit treatment suite.",
    image: "/images/oil-3.avif",
    price: 50000,
    duration: "75 MINS",
    specialist: "Nabila Karim",
    highlights: [
      "Choice of calming essential oil blend",
      "Warm towel back compression",
      "Full neck, shoulder & back release",
    ],
  },
  {
    id: "srv-08",
    slug: "bridal-beauty-trial",
    name: "Bridal Beauty Trial",
    category: "makeup",
    description:
      "Personalized consultation and full trial run to craft your signature look for weddings and milestone events.",
    image: "/images/skin-care-1.avif",
    price: 65000,
    duration: "90 MINS",
    specialist: "Teniola Ojo",
    highlights: [
      "Shade matching & mood-board review",
      "Full photo-ready trial application",
      "Touch-up recommendations",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(
  category: ServiceCategorySlug
): Service[] {
  return services.filter((s) => s.category === category);
}

export function getFeaturedServices(): Service[] {
  return services.filter((s) => s.featured);
}
