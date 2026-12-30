import { motion } from "motion/react";
import menuData from "@/data/menu";

/**
 * SignatureCreations - Highlights selected distinctive menu items
 * from the ASCENT category.
 *
 * Featured items per brief:
 * - Honey Miso Latte
 * - Coffee Picante
 * - Mont Blanc
 * - Mont Berry Blush
 * - Rose Iced Latte with Rose Cold Foam
 * - Rum Barrel Cold Brew
 * - Vietnamese Coffee
 * - Japanese Drip Cold Brew
 */

export function SignatureCreations() {
  const ascentItems = menuData.menuCategories.find(
    (cat) => cat.label === "ASCENT"
  )?.items || [];

  // Highlighted items from ASCENT category
  const highlightedItems = ascentItems.filter((item) =>
    [
      "Honey Miso Latte (Okiro Edition)",
      "Coffee Picante (Okiro Edition)",
      "Mont Blanc (Okiro Edition)",
      "Mont Berry Blush (Okiro Edition)",
      "Rose Iced Latte with Rose Cold Foam (Okiro Edition)",
      "Rum Barrel Cold Brew",
      "Vietnamese (Hot/Iced)",
      "Japanese Drip Cold Brew",
    ].includes(item.name)
  );

  return (
    <section
      className="py-24 bg-[var(--color-espresso, #241b18)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Decorative wave */}
        <WavePattern
          size={80}
          color="rgba(217, 75, 63, 0.15)"
          className="absolute top-0 left-1/2 -translate-x-1/2"
        />

        <div className="prose lg:prose-xl max-w-2xl mx-auto">
          {/* Section header */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--color-vermilion, #d94b3f)]/10 text-[var(--color-vermilion, #d94b3f)] text-sm font-medium uppercase tracking-wider mb-8 rounded-full">
            <CloudPattern size={12} className="h-3 w-3" />
            SIGNATURE CREATIONS
          </div>

          {/* Headline */}
          <motion.h2
            className="text-4xl md:text-5xl font-display font-bold text-[var(--color-ivory, #f5f0e7)] leading-tight mb-10"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            From Our creations
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            animateChildren
            duration="0.6"
          >
            {highlightedItems.map((item) => (
              <motion.div
                key={item.id}
                className="bg-[var(--color-ivory, #f5f0e7)] rounded-2xl p-6 hover:bg-[var(--color-vermilion, #d94b3f)]/5 transition-colors"
                animate={{ opacity: [0, 1], y: [20, 0] }}
                transition={{ duration: 0.6, delay: item.index * 0.08 }}
              >
                {/* Price */}
                <div className="text-3xl font-display font-bold text-[var(--color-espresso, #241b18)] mb-2">
                  ₹{item.price}
                </div>

                {/* Name */}
                <motion.h3
                  className="text-lg font-display font-medium text-[var(--color-espresso, #241b18)] mb-3"
                  animate={{ opacity: [0, 1], y: [10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {item.name}
                </motion.h3>

                {/* Description */}
                <motion.p
                  className="text-sm text-[var(--color-espresso, #241b18)] leading-relaxed line-clamp-2"
                  animate={{ opacity: [0, 1], y: [10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {item.description}
                </motion.p>

                {/* Add-ons if present */}
                {item.addOns && item.addOns.length > 0 && (
                  <div className="mt-4 text-xs text-[var(--color-vermilion, #d94b3f)]">
                    {item.addOns.map((addOn) => (
                      <span key={addOn.id}>
                        {addOn.name}: +₹{addOn.price}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}