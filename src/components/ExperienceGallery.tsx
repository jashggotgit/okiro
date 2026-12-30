import ImagePlaceholder from "@/components/ImagePlaceholder";
import { motion } from "motion/react";

/**
 * ExperienceGallery - Visually interesting section representing
 * the cafe experience.
 *
 * Includes image placeholders for:
 * - Coffee preparation
 * - Beverages
 * - Food
 * - Interiors
 * - Social experiences
 *
 * No invented actual food items or real Okiro photographs.
 */

export function ExperienceGallery() {
  return (
    <section
      className="py-24 bg-[var(--color-ivory, #f5f0e7)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--color-vermilion, #d94b3f)]/10 text-[var(--color-vermilion, #d94b3f)] text-sm font-medium uppercase tracking-wider mb-6 rounded-full">
            <CloudPattern size={12} className="h-3 w-3" />
            EXPERIENCE
          </div>

          <motion.h2
            className="text-4xl md:text-5xl font-display font-bold text-[var(--color-espresso, #241b18)] leading-tight"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            The Okiro Experience
          </motion.h2>

          <motion.p
            className="text-lg text-[var(--color-espresso, #241b18)] leading-relaxed mt-4"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A space where coffee craft, Japanese-inspired techniques, and
            contemporary design come together.
          </motion.p>
        </div>

        {/* Grid of image placeholders */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {/* Coffee Preparation */}
          <ImagePlaceholder
            size="interior"
            alt="Coffee preparation at Okiro Coffee Roasters"
            label={true}
          />

          {/* Beverages */}
          <ImagePlaceholder
            size="drink"
            alt="Beverages at Okiro Coffee Roasters"
            label={true}
          />

          {/* Food */}
          <ImagePlaceholder
            size="food"
            alt="Food items at Okiro Coffee Roasters"
            label={true}
          />

          {/* Interiors */}
          <ImagePlaceholder
            size="interior"
            alt="Interiors at Okiro Coffee Roasters"
            label={true}
          />

          {/* Social experiences */}
          <ImagePlaceholder
            size="gallery"
            alt="Social experiences at Okiro Coffee Roasters"
            label={true}
          />

          {/* Additional placeholder for balance */}
          <ImagePlaceholder
            size="drink"
            alt="Okiro Coffee Roasters ambiance"
            label={true}
          />

          {/* Another placeholder */}
          <ImagePlaceholder
            size="food"
            alt="Okiro Coffee Roaster's crafted beverages"
            label={true}
          />
        </div>
      </div>
    </section>
  );
}