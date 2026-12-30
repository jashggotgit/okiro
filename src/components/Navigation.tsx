"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

/**
 * Navigation - Responsive navigation for Okiro Coffee Roasters.
 */
const NAV_LINKS = [
  { href: "#top", label: "Home" },
  { href: "#our-story", label: "Our Story" },
  { href: "#menu", label: "Menu" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Visit Us" },
];

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <nav
        aria-label="Primary"
        className="fixed top-0 left-0 right-0 z-50 border-b border-vermilion/20 bg-ivory/85 backdrop-blur-lg"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link
            href="#top"
            className="font-display text-2xl font-bold tracking-wider text-espresso transition-colors hover:text-vermilion"
          >
            OKIRO
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-espresso transition-colors hover:text-vermilion"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#menu"
              className="rounded-full bg-vermilion px-5 py-2 font-display text-sm font-bold text-ivory transition-opacity hover:opacity-90"
            >
              Explore Menu
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="rounded-lg p-2 text-espresso transition-colors hover:bg-vermilion/10 hover:text-vermilion md:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-ivory px-6 pt-20 md:hidden"
        >
          <div className="flex flex-col items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="font-display text-2xl font-bold text-espresso transition-colors hover:text-vermilion"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-4">
            <Link
              href="#menu"
              onClick={closeMenu}
              className="rounded-full bg-vermilion px-6 py-3 font-display font-bold text-ivory transition-opacity hover:opacity-90"
            >
              Menu
            </Link>
            <Link
              href="#contact"
              onClick={closeMenu}
              className="rounded-full border border-vermilion px-6 py-3 font-display font-bold text-vermilion transition-colors hover:bg-vermilion/10"
            >
              Visit Us
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
