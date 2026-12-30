"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { MENU_DATA, type MenuCategory } from "@/data/menu";
import { CloudPattern } from "@/components/ImagePlaceholder";

const ZENITH_CATEGORY_LABEL = "ZENITH";
const ALL_CATEGORIES_LABEL = "ALL";

/**
 * CompleteMenu - Interactive menu experience with all 6 categories
 * (STIR, ASCENT, FLOAT, FUNCTIONAL DRINKS, COLD BREW, ZENITH).
 */
export function CompleteMenu() {
  const categories = MENU_DATA.categories;
  const zenith = MENU_DATA.zenith;
  const navLabels = [
    ALL_CATEGORIES_LABEL,
    ...categories.map((category) => category.label),
    ZENITH_CATEGORY_LABEL,
  ];

  const [activeCategory, setActiveCategory] = useState<string>(
    categories[0]?.label ?? ALL_CATEGORIES_LABEL
  );

  const visibleCategories: MenuCategory[] =
    activeCategory === ALL_CATEGORIES_LABEL
      ? categories
      : categories.filter((category) => category.label === activeCategory);

  const showZenith =
    activeCategory === ALL_CATEGORIES_LABEL ||
    activeCategory === ZENITH_CATEGORY_LABEL;

  const hasVisibleContent = visibleCategories.length > 0 || showZenith;

  return (
    <section
      id="menu"
      className="relative scroll-mt-20 overflow-hidden bg-ivory py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-vermilion/10 px-3 py-1.5 text-sm font-medium uppercase tracking-wider text-vermilion">
            <CloudPattern size={12} className="h-3 w-3" />
            COMPLETE MENU
          </div>
          <h2 className="font-display text-4xl font-bold leading-tight text-espresso md:text-5xl">
            Our Offerings
          </h2>
        </div>

        {/* Category Navigation */}
        <div
          className="mb-12 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Menu categories"
          data-category-nav
        >
          {navLabels.map((label) => {
            const isActive = activeCategory === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(label)}
                aria-label={`Show ${label} menu`}
                className={`rounded-full px-4 py-2 text-sm transition-all ${
                  isActive
                    ? "bg-vermilion font-display font-medium text-ivory shadow-sm"
                    : "border border-vermilion/50 text-espresso hover:border-vermilion hover:bg-vermilion/10 hover:text-vermilion"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Menu Categories */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-14"
        >
          {visibleCategories.map((category) => (
            <div key={category.id} className="space-y-6">
              <div className="border-b border-vermilion/20 pb-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold tracking-wide text-espresso md:text-3xl">
                    {category.label}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-wider text-vermilion">
                    {category.items.length}{" "}
                    {category.items.length === 1 ? "item" : "items"}
                  </span>
                </div>
                {category.description && (
                  <p className="mt-2 text-base text-espresso/80">
                    {category.description}
                  </p>
                )}
                {category.note && (
                  <p className="mt-1.5 text-sm font-medium text-vermilion">
                    {category.note}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {category.items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="rounded-xl border border-sand/70 bg-ivory p-5 transition-colors hover:border-vermilion/40"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: Math.min(index * 0.025, 0.2),
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-display text-lg font-medium text-espresso">
                        {item.name}
                      </h4>
                      <span className="shrink-0 font-display text-xl font-bold text-espresso">
                        ₹{item.price}
                      </span>
                    </div>

                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-espresso/75">
                        {item.description}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>

              {category.addOns.length > 0 && (
                <div className="rounded-xl border border-vermilion/20 bg-sand/25 p-5">
                  <div className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-vermilion">
                    Add-ons
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {category.addOns.map((addOn) => (
                      <span
                        key={addOn.id}
                        className="inline-flex items-center gap-2 rounded-full border border-vermilion/25 bg-ivory px-3 py-1.5 text-sm text-espresso"
                      >
                        <span>{addOn.name}</span>
                        <span className="font-display font-bold text-vermilion">
                          +₹{addOn.price}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {showZenith && (
            <div className="space-y-6">
              <div className="border-b border-vermilion/20 pb-4">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold tracking-wide text-espresso md:text-3xl">
                    {ZENITH_CATEGORY_LABEL}
                  </h3>
                  <span className="font-display text-2xl font-bold text-vermilion">
                    ₹{zenith.price}
                  </span>
                </div>
                <p className="mt-2 text-base text-espresso/80">
                  {zenith.description}
                </p>
                <p className="mt-1.5 text-sm font-medium text-vermilion">
                  {zenith.availability} {zenith.note}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                {zenith.techniques.map((technique) => (
                  <div
                    key={technique}
                    className="rounded-xl border border-sand/80 bg-ivory p-4 text-center font-display text-sm font-medium text-espresso"
                  >
                    {technique}
                  </div>
                ))}
              </div>
            </div>
          )}

          {!hasVisibleContent && (
            <div className="py-12 text-center text-espresso/75">
              No menu items found for {activeCategory}.
            </div>
          )}
        </motion.div>

        {/* Tax and service charge note */}
        <p className="mt-12 border-t border-vermilion/20 pt-6 text-xs text-espresso/70">
          {MENU_DATA.footerNote}
        </p>
      </div>
    </section>
  );
}
