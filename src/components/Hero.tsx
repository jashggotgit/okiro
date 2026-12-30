import ImagePlaceholder from "@/components/ImagePlaceholder";
import { CloudPattern, WavePattern } from "@/components/ImagePlaceholder";
import { motion } from "motion/react";

/**
 * Hero - The premium first viewport.
 *
 * Requirements from brief:
 * - Expressive oversized typography: "COFFEE, REIMAGINED."
 * - Supporting copy: "An exploration of coffee, craft and unexpected flavour."
 * - Strong vermilion and ivory contrast
 * - Original cloud/wave visual elements
 * - Interesting editorial layout
 * - Clear menu CTA linking to #menu
 * - Visit CTA linking to #contact
 * - Carefully designed image placeholder retaining composition
 * - Must look exceptional on desktop and mobile
 */

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-ivory, #f5f0e7)]"
    >
      {/* Decorative wave pattern at top */}
      <WavePattern
        size={120}
        color="rgba(217, 75, 63, 0.1)"
        className="absolute top-0 left-1/2 -translate-x-1/2"
      />

      {/* Decorative cloud motif */}
      <CloudPattern
        size={80}
        color="rgba(217, 75, 63, 0.08)"
        className="absolute bottom-0 right-0 -translate-y-1/2"
      />

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center max-w-5xl">
          {/* Text Content */}
          <div>
            {/* Category label */}
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--color-vermilion, #d94b3f)]/10 text-[var(--color-vermilion, #d94b3f)] text-sm font-medium uppercase tracking-wider rounded-full mb-6"
            >
              <CloudPattern size={12} className="h-3 w-3" />
              SPECIALTY COFFEE
            </span>

            {/* Main headline with Motion reveal */}
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-display font-bold text-[var(--color-espresso, #241b18)] leading-tight mb-6"
              animate={{ opacity: [0, 1], y: [30, 0] }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              COFFEE,
            </motion.h1>

            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-display font-bold text-[var(--color-vermilion, #d94b3f)] leading-tight mb-6"
              animate={{ opacity: [0, 1], y: [30, 0] }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              REIMAGINED.
            </motion.h1>

            {/* Supporting copy */}
            <motion.p
              className="text-lg md:text-xl text-[var(--color-espresso, #241b18)] leading-relaxed max-w-xl mb-8"
              animate={{ opacity: [0, 1], y: [30, 0] }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              An exploration of coffee, craft and unexpected flavour.
            </motion.p>

            {/* CTA Buttons */}
            <div className="flex gap-4 flex-wrap">
              {/* Menu CTA - links to menu section */}
              <motion.Link
                href="#menu"
                className="bg-[var(--color-vermilion, #d94b3f)] text-[var(--color-ivory, #f5f0e7)] font-display font-bold py-3 px-6 rounded-full transition-all hover:shadow-lg hover:shadow-[var(--color-vermilion, #d94b3f)]/25"
                animate={{ opacity: [0, 1], x: [20, 0] }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Explore Menu
              </motion.Link>

              {/* Visit CTA */}
              <motion.Link
                href="#contact"
                className="border border-[var(--color-vermilion, #d94b3f)] text-[var(--color-vermilion, #d94b3f)] font-display font-bold py-3 px-6 rounded-full transition-all"
                animate={{ opacity: [0, 1], x: [20, 0] }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                Visit Us
              </motion.Link>
            </div>
          </div>

          {/* Image placeholder with intentional composition */}
          <div className="lg:col-span-1 self-center">
            <ImagePlaceholder
              size="hero"
              alt="Hero image - Okiro Coffee Roasters premium cafe experience"
              label={process.env.NODE_ENV !== "production"}
              className="border-[var(--color-vermilion, #d94b3f)]"
            />
          </div>
        </div>

        {/* Bottom decorative element - subtle geometric pattern */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-t from-transparent via-[var(--color-vermilion, #d94b3f)]/5 to-transparent"
        />
      </div>
    </section>
  );
}

/**
 * HeroStats - Optional secondary hero information.
 * Currently not used in main hero, but available for future expansion.
 */
export function HeroStats() {
  return (
    <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto py-12">
      <div className="text-center">
        <div className="text-4xl md:text-5xl font-display font-bold text-[var(--color-vermilion, #d94b3f)]">393</div>
        <div className="text-sm font-medium text-[var(--color-espresso, #241b18)] mt-1">Reviews</div>
      </div>
      <div className="text-center">
        <div className="text-4xl md:text-5xl font-display font-bold text-[var(--color-vermilion, #d94b3f)]">4.5</div>
        <div className="text-sm font-medium text-[var(--color-espresso, #241b18)] mt-1">/ 5</div>
      </div>
      <div className="text-center">
        <div className="text-4xl md:text-5xl font-display font-bold text-[var(--color-vermilion, #d94b3f)]">7</div>
        <div className="text-sm font-medium text-[var(--color-espresso, #241b18)] mt-1">Days</div>
      </div>
    </div>
  );
}