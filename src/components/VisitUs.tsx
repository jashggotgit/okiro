import { motion } from "motion/react";
import { MapMarker, Phone, Mail, Globe, Clock } from "lucide-react";

/**
 * VisitUs - Contact and directions section.
 *
 * Includes:
 * - Okiro Coffee Roasters address
 * - Click-to-call phone link
 * - Google Maps directions
 * - Opening hours
 * - Contact information
 */

export function VisitUs() {
  const address = "VIP Estate, A-25, Khamardih Road, beside CRPF, VIP Colony, Raipur, Chhattisgarh 492014, India";
  const phone = "+91 99811 99949";
  const hours = "8:00 AM – 11:30 PM, seven days a week, subject to confirmation";

  return (
    <section
      className="py-24 bg-[var(--color-espresso, #241b18)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--color-vermilion, #d94b3f)]/10 text-[var(--color-vermilion, #d94b3f)] text-sm font-medium uppercase tracking-wider mb-6 rounded-full">
            <CloudPattern size={12} className="h-3 w-3" />
            VISIT US
          </div>

          <motion.h2
            className="text-4xl md:text-5xl font-display font-bold text-[var(--color-ivory, #f5f0e7)] leading-tight"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Visit Us
          </motion.h2>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Address */}
          <div>
            <motion.div
              className="flex items-start gap-3 mb-4"
              animate={{ opacity: [0, 1], y: [10, 0] }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <MapMarker
                className="text-[var(--color-vermilion, #d94b3f)] flex-shrink-0 mt-1"
                width={20}
                height={20}
              />
              <div>
                <motion.p
                  className="text-[var(--color-ivory, #f5f0e7)] font-medium"
                  animate={{ opacity: [0, 1], x: [10, 0] }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {address}
                </motion.p>
              </div>
            </motion.div>
          </div>

          {/* Phone - click-to-call */}
          <div>
            <motion.div
              className="flex items-center gap-3 mb-4"
              animate={{ opacity: [0, 1], y: [10, 0] }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Phone
                className="text-[var(--color-vermilion, #d94b3f)] flex-shrink-0 mt-1"
                width={20}
                height={20}
              />
              <div>
                <motion.a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="text-[var(--color-ivory, #f5f0e7)] font-medium transition-colors"
                  animate={{ opacity: [0, 1], x: [10, 0] }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  {phone}
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Hours */}
          <div>
            <motion.div
              className="flex items-start gap-3 mb-4"
              animate={{ opacity: [0, 1], y: [10, 0] }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Clock
                className="text-[var(--color-vermilion, #d94b3f)] flex-shrink-0 mt-1"
                width={20}
                height={20}
              />
              <div>
                <motion.p
                  className="text-[var(--color-ivory, #f5f0e7)] font-medium"
                  animate={{ opacity: [0, 1], x: [10, 0] }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  {hours}
                </motion.p>
              </div>
            </motion.div>
          </div>

          {/* Google Maps link */}
          <div>
            <motion.a
              href="https://www.google.com/maps/search/?api=1&query=VIP+Estate,+A-25,+Khamardih+Road,+beside+CRPF,+VIP+Colony,+Raipur,+Chhattisgarh+492014,+India"
              className="grid grid-cols-2 gap-2 items-center"
              target="_blank"
              rel="noopener noreferrer"
              animate={{ opacity: [0, 1], y: [10, 0] }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <MapMarker
                className="text-[var(--color-vermilion, #d94b3f)]"
                width={20}
                height={20}
              />
              <div>
                <p className="text-[var(--color-ivory, #f5f0e7)] text-sm font-medium">
                  Get Directions
                </p>
                <p className="text-[var(--color-vermilion, #d94b3f)] text-xs">
                  Open in Maps
                </p>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}