"use client";

import { motion } from "motion/react";
import { MENU_DATA, type MenuItem } from "@/data/menu";
import { CloudPattern, WavePattern } from "@/components/ImagePlaceholder";

const FEATURED_ITEM_IDS = [
  "honey-miso-latte",
  "coffee-picante",
  "mont-blanc",
  "mont-berry-blush",
  "rose-iced-latte-rose-cold-foam",
  "rum-barrel-aged-cold-brew",
  "vietnamese",
  "japanese-drip-cold-brew-8hr",
] as const;

type FeaturedEntry = {
  item: MenuItem;
  categoryLabel: string;
};

/**
 * SignatureCreations - Highlights selected distinctive menu items.
 */
export function SignatureCreations() {
  const allItemsWithCategory: FeaturedEntry[] = MENU_DATA.categories.flatMap(
    (category) =>
      category.items.map((item) => ({
        item,
        categoryLabel: category.label,
      }))
  );

  const highlightedItems = FEATURED_ITEM_IDS.map((id) =>
    allItemsWithCategory.find((entry) => entry.item.id === id)
  ).filter((entry): entry is FeaturedEntry => Boolean(entry));

  return (
    <section
      id="signatures"
      className="relative scroll-mt-20 overflow-hidden bg-espresso py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <WavePattern
          size={80}
          color="rgba(217, 75, 63, 0.2)"
          className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2"
        />

        <div className="mb-12 max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-vermilion/15 px-3 py-1.5 text-sm font-medium uppercase tracking-wider text-vermilion">
            <CloudPattern size={12} className="h-3 w-3" />
            SIGNATURE CREATIONS
          </div>

          <motion.h2
            className="font-display text-4xl font-bold leading-tight text-ivory md:text-5xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            From Our Creations
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlightedItems.map(({ item, categoryLabel }, index) => (
            <motion.div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-ivory/10 bg-ivory p-6 transition-colors hover:border-vermilion/50"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
            >
              <div>
                <div className="mb-3 flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-vermilion">
                    {categoryLabel}
                  </span>
                  <span className="font-display text-2xl font-bold text-espresso">
                    ₹{item.price}
                  </span>
                </div>

                <h3 className="mb-2 font-display text-lg font-medium text-espresso">
                  {item.name}
                </h3>

                {item.description && (
                  <p className="text-sm leading-relaxed text-espresso/80">
                    {item.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
