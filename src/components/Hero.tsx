"use client";

import { motion } from "motion/react";
import ImagePlaceholder, {
  CloudPattern,
  WavePattern,
} from "@/components/ImagePlaceholder";

/**
 * Hero - The primary viewport for Okiro Coffee Roasters.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ivory pt-20"
    >
      <WavePattern
        size={120}
        color="rgba(217, 75, 63, 0.12)"
        className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2"
      />

      <CloudPattern
        size={80}
        color="rgba(217, 75, 63, 0.1)"
        className="pointer-events-none absolute right-6 bottom-6"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-vermilion/10 px-3 py-1.5 text-sm font-medium uppercase tracking-wider text-vermilion">
              <CloudPattern size={12} className="h-3 w-3" />
              SPECIALTY COFFEE
            </span>

            <motion.h1
              className="mb-6 font-display text-5xl font-bold leading-none tracking-tight text-espresso sm:text-7xl lg:text-8xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span className="block">COFFEE,</span>
              <span className="block text-vermilion">REIMAGINED.</span>
            </motion.h1>

            <motion.p
              className="mb-8 max-w-xl text-lg leading-relaxed text-espresso/90 md:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              An exploration of coffee, craft and unexpected flavour.
            </motion.p>

            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#menu"
                className="rounded-full bg-vermilion px-7 py-3.5 font-display font-bold text-ivory transition-all hover:opacity-95 hover:shadow-lg hover:shadow-vermilion/25"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
              >
                Explore Menu
              </motion.a>

              <motion.a
                href="#contact"
                className="rounded-full border border-vermilion px-7 py-3.5 font-display font-bold text-vermilion transition-colors hover:bg-vermilion/10"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
              >
                Visit Us
              </motion.a>
            </div>
          </div>

          <div className="w-full self-center">
            <ImagePlaceholder
              size="hero"
              alt="Hero image - Okiro Coffee Roasters cafe experience"
              label={process.env.NODE_ENV !== "production"}
              className="border-vermilion/40"
            />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-vermilion/20 to-transparent" />
    </section>
  );
}

/**
 * HeroStats - Optional secondary hero information.
 */
export function HeroStats() {
  return (
    <div className="mx-auto grid max-w-2xl grid-cols-3 gap-6 py-12">
      <div className="text-center">
        <div className="font-display text-4xl font-bold text-vermilion md:text-5xl">
          393
        </div>
        <div className="mt-1 text-sm font-medium text-espresso">Reviews</div>
      </div>
      <div className="text-center">
        <div className="font-display text-4xl font-bold text-vermilion md:text-5xl">
          4.5
        </div>
        <div className="mt-1 text-sm font-medium text-espresso">/ 5</div>
      </div>
      <div className="text-center">
        <div className="font-display text-4xl font-bold text-vermilion md:text-5xl">
          7
        </div>
        <div className="mt-1 text-sm font-medium text-espresso">Days</div>
      </div>
    </div>
  );
}
