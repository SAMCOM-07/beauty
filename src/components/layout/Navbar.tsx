"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Flower2, Menu, ShoppingBag } from "lucide-react";
import { brand } from "@/data/brand";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { useBookingStore } from "@/store/useBookingStore";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const emptySubscribe = () => () => { };

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const items = useCartStore((state) => state.items);
  const bookings = useBookingStore((state) => state.bookings);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById("hero-section");
      if (hero) {
        setScrolled(hero.getBoundingClientRect().bottom <= 80);
      } else {
        setScrolled(window.scrollY > 560);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  const totalItems = useSyncExternalStore(
    emptySubscribe,
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    () => 0
  );

  const totalBookings = useSyncExternalStore(
    emptySubscribe,
    () => bookings.length,
    () => 0
  );

  const floatingDark = isHome && !scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        isHome
          ? "-mb-[76px] px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8"
          : "border-b border-border/70 bg-cream/92 backdrop-blur-md"
      )}
    >
      <div
        className={cn(
          "relative mx-auto flex max-w-7xl items-center justify-between transition-all duration-300",
          isHome
            ? floatingDark
              ? "h-14 rounded-full border border-cream/15 bg-[#24160b]/15 px-3 backdrop-blur-md sm:h-[60px] sm:px-5"
              : "h-14 rounded-full border border-border/80 bg-cream/15 px-3 shadow-md backdrop-blur-md sm:h-[60px] sm:px-5"
            : "h-16 px-4 sm:px-6 lg:px-8"
        )}
      >
        {/* Desktop Left Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-200",
                  floatingDark
                    ? isActive
                      ? "text-white"
                      : "text-cream/80 hover:text-white"
                    : isActive
                      ? "text-terracotta"
                      : "text-espresso/85 hover:text-terracotta"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className={cn(
            "inline-flex size-10 items-center justify-center rounded-full transition-colors lg:hidden",
            floatingDark
              ? "text-cream hover:bg-cream/15"
              : "text-espresso hover:bg-sand"
          )}
        >
          <Menu className="size-5" />
        </button>

        {/* Brand Logo */}
        <Link
          href="/"
          className={cn(
            "inline-flex items-center gap-2 transition-opacity hover:opacity-85 md:absolute md:left-1/2 md:-translate-x-1/2",
            floatingDark ? "text-cream" : "text-espresso"
          )}
        >
          <Flower2
            className={cn(
              "size-5",
              floatingDark ? "text-terracotta-light" : "text-terracotta"
            )}
            aria-hidden="true"
          />
          <span className="font-heading text-2xl font-semibold tracking-wider uppercase">
            {brand.name}
          </span>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <Link
            href="/book"
            aria-label={`View my bookings (${totalBookings})`}
            title="My Bookings"
            className={cn(
              "relative inline-flex size-10 items-center justify-center rounded-full border transition-colors duration-200",
              floatingDark
                ? "border-cream/30 bg-cream/10 text-cream hover:bg-cream/20"
                : "border-border bg-card text-espresso hover:border-terracotta hover:text-terracotta"
            )}
          >
            <CalendarCheck className="size-4" />
            {totalBookings > 0 && (
              <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-espresso text-[11px] font-semibold text-cream">
                {totalBookings > 99 ? "99+" : totalBookings}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label={`View shopping cart with ${totalItems} items`}
            className={cn(
              "relative inline-flex size-10 items-center justify-center rounded-full border transition-colors duration-200",
              floatingDark
                ? "border-cream/30 bg-cream/10 text-cream hover:bg-cream/20"
                : "border-border bg-card text-espresso hover:border-terracotta hover:text-terracotta"
            )}
          >
            <ShoppingBag className="size-4" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-terracotta text-[11px] font-semibold text-white">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>

          <Link
            href="/services"
            className="hidden items-center justify-center rounded-full bg-terracotta px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-terracotta-dark sm:inline-flex"
          >
            Book Appointment
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="bg-cream">
          <SheetHeader className="border-b border-border pb-4">
            <SheetTitle className="flex items-center gap-2 font-heading text-2xl font-semibold tracking-wider uppercase">
              <Flower2 className="size-5 text-terracotta" aria-hidden="true" />
              {brand.name}
            </SheetTitle>
          </SheetHeader>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 px-4 pt-2"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    isActive
                      ? "bg-terracotta-light text-terracotta-dark"
                      : "text-espresso hover:bg-sand"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-xl px-4 py-3 text-base font-medium text-espresso transition-colors hover:bg-sand"
            >
              My Bookings ({totalBookings})
            </Link>
            <Link
              href="/cart"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-3 text-base font-medium text-espresso transition-colors hover:bg-sand"
            >
              Cart ({totalItems})
            </Link>
          </nav>

          <div className="mt-auto border-t border-border p-4">
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-terracotta px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-terracotta-dark"
            >
              Book Appointment
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
