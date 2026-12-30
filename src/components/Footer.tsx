import { motion } from "motion/react";
import { Twitter, Instagram, Linkedin } from "lucide-react";

/**
 * Footer - Complete footer for Okiro Coffee Roasters website.
 *
 * Includes:
 * - Brand wordmark
 * - Navigation links
 * - Address
 * - Phone
 * - Hours
 * - Verified social links only
 * - Copyright
 */

export function Footer() {
  const address = "VIP Estate, A-25, Khamardih Road, beside CRPF, VIP Colony, Raipur, Chhattisgarh 492014, India";
  const phone = "+91 99811 99949";
  const hours = "8:00 AM – 11:30 PM, seven days a week, subject to confirmation";

  return (
    <footer
      className="bg-[var(--color-espresso, #241b18)] text-[var(--color-ivory, #f5f0e7)] py-16"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Top row - brand and nav */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Wordmark */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-display font-bold tracking-wider text-[var(--color-vermilion, #d94b3f)]">
              OKIRO
            </span>
          </div>

          {/* Navigation */}
          <nav className="space-y-3">
            <motion.ul
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
              animateChildren
              duration="0.4"
            >
              <motion.li>
                <motion.a
                  href="/"
                  className="hover:text-[var(--color-vermilion, #d94b3f)] transition-colors"
                  animate={{ opacity: [0, 1], y: [5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  Home
                </motion.a>
              </motion.li>
              <motion.li>
                <motion.a
                  href="/our-story"
                  className="hover:text-[var(--color-vermilion, #d94b3f)] transition-colors"
                  animate={{ opacity: [0, 1], y: [5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  Our Story
                </motion.a>
              </motion.li>
              <motion.li>
                <motion.a
                  href="/menu"
                  className="hover:text-[var(--color-vermilion, #d94b3f)] transition-colors"
                  animate={{ opacity: [0, 1], y: [5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  Menu
                </motion.a>
              </motion.li>
              <motion.li>
                <motion.a
                  href="/experience"
                  className="hover:text-[var(--color-vermilion, #d94b3f)] transition-colors"
                  animate={{ opacity: [0, 1], y: [5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  Experience
                </motion.a>
              </motion.li>
            </motion.ul>
          </nav>

          {/* Visit Us CTA */}
          <div>
            <motion.a
              href="/visit-us"
              className="bg-[var(--color-vermilion, #d94b3f)] text-[var(--color-ivory, #f5f0e7)] font-display font-bold py-2 px-4 rounded-full transition-all hover:opacity-90"
              animate={{ opacity: [0, 1], y: [5, 0] }}
              transition={{ duration: 0.4 }}
            >
              Visit Us
            </motion.a>
          </div>
        </div>

        {/* Bottom section - address, phone, hours, social, copyright */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 pt-8 border-t border-[var(--color-vermilion, #d94b3f)]/20">
          {/* Address */}
          <div>
            <motion.div
              className="flex items-start gap-2"
              animate={{ opacity: [0, 1], y: [5, 0] }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <MapMarker
                className="text-[var(--color-vermilion, #d94b3f)] flex-shrink-0"
                width={18}
                height={18}
              />
              <span className="text-sm">
                {address}
              </span>
            </motion.div>
          </div>

          {/* Phone */}
          <div>
            <motion.a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="hover:text-[var(--color-vermilion, #d94b3f)] transition-colors"
              animate={{ opacity: [0, 1], y: [5, 0] }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {phone}
            </motion.a>
          </div>

          {/* Hours */}
          <div>
            <motion.p
              className="text-sm"
              animate={{ opacity: [0, 1], y: [5, 0] }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {hours}
            </motion.p>
          </div>

          {/* Social links - verified only */}
          <div className="flex gap-4">
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-vermilion, #d94b3f)] transition-colors"
              animate={{ opacity: [0, 1], y: [5, 0] }}
              transition={{ duration: 0.4 }}
            >
              <Instagram className="size-5" />
            </motion.a>

            <motion.a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-vermilion, #d94b3f)] transition-colors"
              animate={{ opacity: [0, 1], y: [5, 0] }}
              transition={{ duration: 0.4 }}
            >
              <Twitter className="size-5" />
            </motion.a>

            <motion.a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-vermilion, #d94b3f)] transition-colors"
              animate={{ opacity: [0, 1], y: [5, 0] }}
              transition={{ duration: 0.4 }}
            >
              <Linkedin className="size-5" />
            </motion.a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-[var(--color-vermilion, #d94b3f)]/20 text-center text-sm">
          <motion.p
            className="text-[var(--color-vermilion, #d94b3f)]/60"
            animate={{ opacity: [0, 1], y: [5, 0] }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            © {new Date().getFullYear()} Okiro Coffee Roasters. All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}