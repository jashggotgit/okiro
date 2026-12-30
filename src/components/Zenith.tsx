import { motion } from "motion/react";
import menuData from "@/data/menu";

/**
 * Zenith - Japanese-inspired brewing experience section.
 *
 * Features:
 * - AeroPress, French Press, Pour Over V60, Syphon, Kalita,
 *   Clever Dripper, Chemex, Origami and Moka Pot
 * - Brand phrase: "Brewed with Passion, Poured with Purpose"
 * - "Choose hot or iced. Ask your server for the freshest
 *   specialty Indian coffees."
 */

export function Zenith() {
  const zenith = menuData.zenith;

  return (
    <section
      className="py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Decorative wave */}
        <WavePattern
          size={80}
          color="rgba(217, 75, 63, 0.1)"
          className="absolute top-0 left-1/2 -translate-x-1/2"
        />

        <div className="prose lg:prose-xl max-w-2xl mx-auto">
          {/* Section header */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--color-vermilion, #d94b3f)]/10 text-[var(--color-vermilion, #d94b3f)] text-sm font-medium uppercase tracking-wider mb-10 rounded-full">
            <CloudPattern size={12} className="h-3 w-3" />
            ZENITH
          </div>

          {/* Brand phrase - prominent */}
          <motion.p
            className="mb-12 text-3xl md:text-4xl font-display font-bold text-[var(--color-espresso, #241b18)] leading-relaxed text-center"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            "{zenith.brandPhrase || 'Brewed with Passion, Poured with Purpose'}"
          </motion.p>

          {/* Description */}
          <motion.p
            className="mb-10 text-lg text-[var(--color-espresso, #241b18)] leading-relaxed"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {zenith.description}
          </motion.p>

          {/* Price */}
          <div className="mb-12 text-center">
            <motion.div
              className="inline-block bg-[var(--color-vermilion, #d94b3f)] text-[var(--color-ivory, #f5f0e7)] font-display font-bold py-3 px-8 rounded-full"
              animate={{ opacity: [0, 1], y: [20, 0], scale: [0.9, 1] }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              ₹{zenith.price}
            </motion.div>
          </div>

          {/* Brewing techniques grid */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl mx-auto"
            animateChildren
            duration="0.6"
          >
            {zenith.techniques.map((technique) => (
              <motion.div
                key={technique}
                className="bg-[var(--color-ivory, #f5f0e7)] rounded-xl p-6 text-center border border-[var(--color-vermilion, #d94b3f)]/20"
                animate={{ opacity: [0, 1], y: [20, 0] }}
                transition={{ duration: 0.5, delay: technique.index * 0.08 }}
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--color-vermilion, #d94b3f)]/10 flex items-center justify-center">
                  <technique
                    className="text-[var(--color-vermilion, #d94b3f)]"
                  />
                </div>
                <motion.h4
                  className="text-lg font-display font-medium text-[var(--color-espresso, #241b18)] mb-2"
                  animate={{ opacity: [0, 1], y: [10, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  {technique}
                </motion.h4>
                <motion.p
                  className="text-sm text-[var(--color-espresso, #241b18)]"
                  animate={{ opacity: [0, 1], y: [10, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  Ask your server for the freshest specialty Indian coffees.
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}