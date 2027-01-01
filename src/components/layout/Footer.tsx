import Link from "next/link";
import { Flower2, Mail, MapPin, Phone } from "lucide-react";
import { brand } from "@/data/brand";

const quickLinks = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop/perfumes", label: "Perfumes" },
  { href: "/shop/hair", label: "Hair & Wigs" },
  { href: "/services", label: "Services" },
  { href: "/book", label: "My Bookings" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-sand/70 text-espresso">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <Flower2 className="size-6 text-terracotta" aria-hidden="true" />
              <span className="font-heading text-3xl font-semibold tracking-wider uppercase">
                {brand.name}
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {brand.shortDescription}
            </p>
            <p className="inline-block rounded-full border border-border bg-cream px-3 py-1 text-xs font-medium text-cocoa">
              Beauty · Skincare · Salon
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold uppercase tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-terracotta"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold uppercase tracking-wide">
              Social Media
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {brand.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="transition-colors hover:text-terracotta"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Fictional Contact Info */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold uppercase tracking-wide">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-terracotta" />
                <span>{brand.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-terracotta" />
                <span>{brand.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-terracotta" />
                <span>{brand.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p>Built with ❤️ by <Link target="_blank" rel="noopener noreferrer" href="https://samuel.mevads.dev" className="underline text-purple-700">Samuel</Link></p>
        </div>
      </div>
    </footer>
  );
}
