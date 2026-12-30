import { motion } from "motion/react";
import menuData from "@/data/menu";

/**
 * CompleteMenu - Interactive menu experience with all 6 categories.
 *
 * Requirements:
 * - Six menu categories (STIR, ASCENT, FLOAT, FUNCTIONAL DRINKS, COLD BREW, ZENITH)
 * - Category navigation
 * - Clear price hierarchy
 * - Responsive mobile layout
 * - Smooth category transitions
 * - Descriptions where supplied
 * - Add-ons
 * - Clear distinction between categories
 * - Centralized structured menu data (from menu.ts)
 * - No invented dietary labels
 * - No missing products
 * - No invented prices
 * - Tax/service charge note displayed
 */

export function CompleteMenu() {
  const categories = menuData.menuCategories;
  const [activeCategory, setActiveCategory] = React.useState(categories[0].label);

  // Display note
  const displayTaxNote = (
    <div className="mt-8 text-xs text-[var(--color-vermilion, #d94b3f)]/60">
      All prices are exclusive of applicable taxes and service charges.
    </div>
  );

  return (
    <section
      className="py-24 bg-[var(--color-ivory, #f5f0e7)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Tax note */}
        {displayTaxNote}

        {/* Category Navigation */}
        <div className="grid grid-cols-6 gap-2 mb-12" data-category-nav>
          {categories.map((category) => (
            <button
              key={category.label}
              type="button"
              className={`px-4 py-2 rounded-full transition-all ${
                activeCategory === category.label
                  ? "bg-[var(--color-vermilion, #d94b3f)] text-[var(--color-ivory, #f5f0e7)] font-display font-medium"
                  : "border border-[var(--color-vermilion, #d94b3f)] text-[var(--color-espresso, #241b18)] hover:bg-[var(--color-vermilion, #d94b3f)]/20 hover:text-[var(--color-vermilion, #d94b3f)]"
              }`}
              onClick={() => setActiveCategory(category.label)}
              aria-label={`Show ${category.label} menu`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Filter items for active category */}
          const activeItems = categories
            .flatMap((cat) => cat.items)
            .filter((item) => {
              // Show all items when no specific filter, or filter by active category
              return activeCategory === "ALL" || cat.label === activeCategory;
            });

          {activeItems.map((item) => {
            // Find the category this item belongs to
            const parentCategory = categories.find((cat) =>
              cat.items.some((i) => i.id === item.id)
            );

            return (
              <motion.div
                key={item.id}
                className="bg-[var(--color-ivory, #f5f0e7)] rounded-xl p-5 border border-transparent hover:border-[var(--color-vermilion, #d94b3f)]/30 transition-all group"
                animate={{ opacity: [0, 1], y: [20, 0] }}
                transition={{ duration: 0.5, delay: Math.random() * 0.2 }}
              >
                {/* Item name and price */}
                <div className="flex items-baseline gap-2 mb-3">
                  <motion.h3
                    className="text-lg font-display font-medium text-[var(--color-espresso, #241b18)]"
                    animate={{ opacity: [0, 1], x: [10, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    {item.name}
                  </motion.h3>

                  <motion.span
                    className="text-2xl font-display font-bold text-[var(--color-espresso, #241b18)]"
                    animate={{ opacity: [0, 1], x: [-10, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    ₹{item.price}
                  </motion.span>
                </div>

                {/* Description */}
                {item.description && (
                  <motion.p
                    className="text-sm text-[var(--color-espresso, #241b18)] leading-relaxed line-clamp-2 mb-4"
                    animate={{ opacity: [0, 1], x: [10, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    {item.description}
                  </motion.p>
                )}

                {/* Add-ons */}
                {item.addOns && item.addOns.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-transparent">
                    <div className="text-xs text-[var(--color-vermilion, #d94b3f)] font-medium mb-2">
                      Add-ons:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.addOns.map((addOn) => (
                        <span
                          key={addOn.id}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded text-[var(--color-vermilion, #d94b3f)] text-xs"
                        >
                          {addOn.name}: +₹{addOn.price}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Category empty state */}
        {categories.length > 0 && (
          <motion.div
            key={`empty-${activeCategory}`}
            className="col-span-full text-center py-20"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[var(--color-espresso, #241b18)]">
              Showing {activeCategory === "ALL" ? "all" : activeCategory} items
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}