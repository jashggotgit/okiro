"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";

const ADDRESS =
  "VIP Estate, A-25, Khamardih Road, beside CRPF, VIP Colony, Raipur, Chhattisgarh 492014, India";
const PHONE = "+91 99811 99949";
const HOURS =
  "8:00 AM – 11:30 PM, seven days a week, subject to confirmation";

const FOOTER_LINKS = [
  { href: "#top", label: "Home" },
  { href: "#our-story", label: "Our Story" },
  { href: "#menu", label: "Menu" },
  { href: "#experience", label: "Experience" },
];

function InstagramIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/**
 * Footer - Complete footer for Okiro Coffee Roasters website.
 */
export function Footer() {
  return (
    <footer className="border-t border-vermilion/20 bg-espresso py-16 text-ivory">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:items-center">
          <div>
            <Link
              href="#top"
              className="font-display text-2xl font-bold tracking-wider text-vermilion"
            >
              OKIRO
            </Link>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/90 transition-colors hover:text-vermilion"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:text-right">
            <Link
              href="#contact"
              className="inline-block rounded-full bg-vermilion px-5 py-2.5 font-display text-sm font-bold text-ivory transition-opacity hover:opacity-90"
            >
              Visit Us
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 border-t border-vermilion/20 pt-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-2.5">
            <MapPin
              className="mt-0.5 h-[18px] w-[18px] shrink-0 text-vermilion"
              aria-hidden="true"
            />
            <span className="text-sm leading-relaxed text-ivory/85">
              {ADDRESS}
            </span>
          </div>

          <div>
            <a
              href={`tel:${PHONE.replace(/\s+/g, "")}`}
              className="text-sm font-medium text-ivory/90 transition-colors hover:text-vermilion"
            >
              {PHONE}
            </a>
          </div>

          <div>
            <p className="text-sm leading-relaxed text-ivory/85">{HOURS}</p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-ivory/85 transition-colors hover:text-vermilion"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="text-ivory/85 transition-colors hover:text-vermilion"
            >
              <TwitterIcon />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-ivory/85 transition-colors hover:text-vermilion"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-vermilion/20 pt-8 text-center text-sm">
          <motion.p
            className="text-ivory/60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            &copy; {new Date().getFullYear()} Okiro Coffee Roasters. All rights
            reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
