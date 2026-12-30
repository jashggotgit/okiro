"use client";

import { motion } from "motion/react";
import ImagePlaceholder, { CloudPattern } from "@/components/ImagePlaceholder";

const GALLERY_ITEMS = [
  {
    size: "interior" as const,
    alt: "Coffee preparation at Okiro Coffee Roasters",
  },
  {
    size: "drink" as const,
    alt: "Beverages at Okiro Coffee Roasters",
  },
  {
    size: "food" as const,
    alt: "Food pairings at Okiro Coffee Roasters",
  },
  {
    size: "interior" as const,
    alt: "Interiors at Okiro Coffee Roasters",
  },
  {
    size: "gallery" as const,
    alt: "Social experiences at Okiro Coffee Roasters",
  },
  {
    size: "drink" as const,
    alt: "Okiro Coffee Roasters ambiance",
  },
  {
    size: "food" as const,
    alt: "Okiro Coffee Roasters crafted beverages",
  },
  {
    size: "gallery" as const,
    alt: "Japanese-inspired pour-over brewing bar at Okiro Coffee Roasters",
  },
];

/**
 * ExperienceGallery - Visual gallery representing the Okiro cafe experience.
 */
export function ExperienceGallery() {
  const showPlaceholderLabels = process.env.NODE_ENV !== "production";

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 overflow-hidden bg-ivory py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-vermilion/10 px-3 py-1.5 text-sm font-medium uppercase tracking-wider text-vermilion">
            <CloudPattern size={12} className="h-3 w-3" />
            EXPERIENCE
          </div>

          <motion.h2
            className="font-display text-4xl font-bold leading-tight text-espresso md:text-5xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            The Okiro Experience
          </motion.h2>

          <motion.p
            className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-espresso/85"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            A space where coffee craft, Japanese-inspired techniques, and
            contemporary design come together.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_ITEMS.map((item) => (
            <ImagePlaceholder
              key={item.alt}
              size={item.size}
              alt={item.alt}
              label={showPlaceholderLabels}
              style={{ aspectRatio: "4 / 3" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
