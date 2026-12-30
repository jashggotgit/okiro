"use client";

import { motion } from "motion/react";
import { CloudPattern, WavePattern } from "@/components/ImagePlaceholder";

/**
 * BrandIntroduction - Introduces Okiro as a specialty coffee and
 * contemporary dining destination.
 */
export function BrandIntroduction() {
  return (
    <section
      id="our-story"
      className="relative scroll-mt-20 overflow-hidden bg-ivory py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <WavePattern
          size={80}
          color="rgba(217, 75, 63, 0.1)"
          className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2"
        />

        <div className="mx-auto max-w-2xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-vermilion/10 px-3 py-1.5 text-sm font-medium uppercase tracking-wider text-vermilion">
            <CloudPattern size={12} className="h-3 w-3" />
            OUR STORY
          </div>

          <motion.h2
            className="mb-6 font-display text-4xl font-bold leading-tight text-espresso md:text-5xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            Coffee Crafted
          </motion.h2>

          <motion.p
            className="mb-6 text-lg leading-relaxed text-espresso/90"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Nestled in the heart of Raipur, Chhattisgarh, Okiro Coffee Roasters
            is a destination where coffee craft meets contemporary design. Our
            journey begins with a passion for exceptional coffee, Japanese-inspired
            brewing techniques, and experimental beverages that surprise and
            delight.
          </motion.p>

          <motion.p
            className="mt-8 border-t border-vermilion/20 pt-8 font-display text-xl font-medium text-vermilion"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            &ldquo;Brewed with Passion, Poured with Purpose&rdquo;
          </motion.p>
        </div>
      </div>
    </section>
  );
}
