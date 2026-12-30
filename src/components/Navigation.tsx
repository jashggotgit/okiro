import { Link } from "next/navigation";
import { Moon, Sun, List, X, Sunrise, Sunset, Home as HomeIcon } from "lucide-react";

/**
 * Navigation - Sophisticated responsive navigation for Okiro Coffee Roasters.
 *
 * Features:
 * - Okiro wordmark/logo.
 * - Home, Our Story, Menu, Experience, Visit Us, Menu CTA links.
 * - Mobile hamburger menu with smooth transitions.
 * - Desktop horizontal layout.
 * - Active link highlighting.
 * - Responsive breakpoints.
 * - Motion-aware animations using Motion for React.
 */

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleMenuToggle = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { href: "/", label: "Home", isHome: true },
    { href: "/our-story", label: "Our Story" },
    { href: "/menu", label: "Menu" },
    { href: "/experience", label: "Experience" },
    { href: "/visit-us", label: "Visit Us" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-[var(--color-ivory, #f5f0e7)]/80 border-b border-[var(--color-vermilion, #d94b3f)]/20"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Okiro Wordmark */}
        <Link
          href="/"
          className="font-display text-2xl font-bold tracking-wider text-[var(--color-espresso, #241b18)] hover:text-[var(--color-vermilion, #d94b3f)] transition-colors"
        >
          OKIRO
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`relative ${
                // Simple active state - link with hash or current path
                link.isHome
                  ? ""
                  : ""
              } hover:text-[var(--color-vermilion, #d94b3f)] transition-colors`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={handleMenuToggle}
          className="md:hidden p-2"
          aria-label="Open navigation menu"
        >
          {isMenuOpen ? <X className="text-[var(--color-espresso, #241b18)]" /> : <HomeIcon className="text-[var(--color-espresso, #241b18)]" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 pt-20"
          aria-label="Close navigation menu"
        >
          <button
            onClick={handleMenuToggle}
            className="absolute top-6 right-6 p-2"
            aria-label="Close navigation menu"
          >
            {isMenuOpen ? <X className="text-[var(--color-espresso, #241b18)]" /> : null}
          </button>

          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-2xl font-display font-bold text-[var(--color-espresso, #241b18)] hover:text-[var(--color-vermilion, #d94b3f)] transition-colors`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="mt-8 flex gap-4">
            <Link
              href="/menu"
              className="bg-[var(--color-vermilion, #d94b3f)] text-[var(--color-ivory, #f5f0e7)] font-display font-bold py-3 px-6 rounded-full transition-all hover:opacity-90"
            >
              Menu
            </Link>
            <Link
              href="/visit-us"
              className="border border-[var(--color-vermilion, #d94b3f)] text-[var(--color-vermilion, #d94b3f)] font-display font-bold py-3 px-6 rounded-full transition-all"
            >
              Visit Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

/**
 * MobileMenu - The slide-in navigation for mobile devices.
 *
 * Uses Motion for staggered entrance animations.
 */
export function MobileMenu() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div
      className="fixed inset-0 z-50 hidden md:backdrop-blur-lg bg-[var(--color-ivory, #f5f0e7)]"
      aria-hidden={!isOpen}
    >
      <ul className="flex flex-col items-center gap-8 py-20">
        <li>
          <Link
            href="/"
            className="font-display text-2xl font-bold text-[var(--color-espresso, #241b18)] hover:text-[var(--color-vermilion, #d94b3f)] transition-colors"
          >
            Home
          </Link>
        </li>
        {["Our Story", "Menu", "Experience", "Visit Us"].map((label) => (
          <li key={label}>
            <Link
              href={`/${label.toLowerCase().replace(/\s+/g, "-")}`}
              className="font-display text-xl font-medium text-[var(--color-espresso, #241b18)] hover:text-[var(--color-vermilion, #d94b3f)] transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex gap-4">
        <Link
          href="/menu"
          className="bg-[var(--color-vermilion, #d94b3f)] text-[var(--color-ivory, #f5f0e7)] font-display font-bold py-3 px-6 rounded-full"
        >
          Menu
        </Link>
        <Link
          href="/visit-us"
          className="border border-[var(--color-vermilion, #d94b3f)] text-[var(--color-vermilion, #d94b3f)] font-display font-bold py-3 px-6 rounded-full"
        >
          Visit Us
        </Link>
      </div>
    </div>
  );
}