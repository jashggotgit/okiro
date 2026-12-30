"use client";

import { motion } from "motion/react";
import { Coffee } from "lucide-react";
import { MENU_DATA } from "@/data/menu";
import { CloudPattern, WavePattern } from "@/components/ImagePlaceholder";

/**
 * Zenith - Japanese-inspired brewing experience section.
 */
export function Zenith() {
  const zenith = MENU_DATA.zenith;

  return (
    <section
      id="zenith"
      className="relative scroll-mt-20 overflow-hidden bg-sand/30 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <WavePattern
          size={80}
          color="rgba(217, 75, 63, 0.12)"
          className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2"
        />

        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-vermilion/10 px-3 py-1.5 text-sm font-medium uppercase tracking-wider text-vermilion">
            <CloudPattern size={12} className="h-3 w-3" />
            ZENITH
          </div>

          <motion.p
            className="mb-6 font-display text-3xl font-bold leading-snug text-espresso md:text-4xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            &ldquo;{zenith.brandPhrase}&rdquo;
          </motion.p>

          <motion.p
            className="mb-4 text-lg leading-relaxed text-espresso/85"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {zenith.description}
          </motion.p>

          <motion.p
            className="mb-8 text-sm font-medium text-espresso/75"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {zenith.availability} {zenith.note}
          </motion.p>

          <div className="mb-12">
            <motion.span
              className="inline-block rounded-full bg-vermilion px-8 py-3 font-display text-xl font-bold text-ivory"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.2 }}
            >
              ₹{zenith.price}
            </motion.span>
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {zenith.techniques.map((technique, index) => (
            <motion.div
              key={technique}
              className="rounded-xl border border-vermilion/20 bg-ivory p-6 text-center"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.25) }}
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-vermilion/10">
                <Coffee className="h-5 w-5 text-vermilion" aria-hidden="true" />
              </div>
              <h3 className="mb-1 font-display text-lg font-medium text-espresso">
                {technique}
              </h3>
              <p className="text-sm text-espresso/75">{zenith.availability}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
