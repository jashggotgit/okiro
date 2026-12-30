import { motion } from "motion/react";

/**
 * BrandIntroduction - Introduces Okiro as a specialty coffee and
 * contemporary dining destination.
 *
 * Uses concise editorial copy per the brief. No invented brand history.
 */

export function BrandIntroduction() {
  return (
    <section
      className="py-24 bg-[var(--color-ivory, #f5f0e7)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Decorative wave at top */}
        <WavePattern
          size={80}
          color="rgba(217, 75, 63, 0.08)"
          className="absolute top-0 left-1/2 -translate-x-1/2"
        />

        <div className="prose lg:prose-xl max-w-2xl mx-auto">
          {/* Section header */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--color-vermilion, #d94b3f)]/10 text-[var(--color-vermilion, #d94b3f)] text-sm font-medium uppercase tracking-wider mb-8 rounded-full">
            <CloudPattern size={12} className="h-3 w-3" />
            OUR STORY
          </div>

          {/* Headline */}
          <motion.h2
            className="text-4xl md:text-5xl font-display font-bold text-[var(--color-espresso, #241b18)] leading-tight mb-6"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Coffee Crafted
          </motion.h2>

          {/* Editorial copy - from brief, concise and authentic */}
          <motion.p
            className="text-lg text-[var(--color-espresso, #241b18)] leading-relaxed mb-6"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Nestled in the heart of Raipur, Chhattisgarh, Okiro Coffee Roasters
            is a destination where coffee craft meets contemporary design. Our
            journey begins with a passion for exceptional coffee, Japanese-inspired
            brewing techniques, and experimental beverages that surprise and delight.
          </motion.p>

          {/* Highlighted design phrase */}
          <motion.p
            className="mt-8 pt-8 border-t border-[var(--color-vermilion, #d94b3f)]/20"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            '"Brewed with Passion, Poured with Purpose"'
          </motion.p>
        </div>
      </div>
    </section>
  );
}