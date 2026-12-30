"use client";

import { motion } from "motion/react";
import { MapPin, Phone, Clock } from "lucide-react";
import { CloudPattern } from "@/components/ImagePlaceholder";

const ADDRESS =
  "VIP Estate, A-25, Khamardih Road, beside CRPF, VIP Colony, Raipur, Chhattisgarh 492014, India";
const PHONE = "+91 99811 99949";
const HOURS =
  "8:00 AM – 11:30 PM, seven days a week, subject to confirmation";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=VIP+Estate,+A-25,+Khamardih+Road,+beside+CRPF,+VIP+Colony,+Raipur,+Chhattisgarh+492014,+India";

/**
 * VisitUs - Contact and directions section.
 */
export function VisitUs() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-espresso py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-vermilion/15 px-3 py-1.5 text-sm font-medium uppercase tracking-wider text-vermilion">
            <CloudPattern size={12} className="h-3 w-3" />
            VISIT US
          </div>

          <motion.h2
            className="font-display text-4xl font-bold leading-tight text-ivory md:text-5xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            Visit Us
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            className="flex items-start gap-3"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <MapPin
              className="mt-1 h-5 w-5 shrink-0 text-vermilion"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed font-medium text-ivory">
              {ADDRESS}
            </p>
          </motion.div>

          <motion.div
            className="flex items-start gap-3"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <Phone
              className="mt-1 h-5 w-5 shrink-0 text-vermilion"
              aria-hidden="true"
            />
            <a
              href={`tel:${PHONE.replace(/\s+/g, "")}`}
              className="font-medium text-ivory transition-colors hover:text-vermilion"
            >
              {PHONE}
            </a>
          </motion.div>

          <motion.div
            className="flex items-start gap-3"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            <Clock
              className="mt-1 h-5 w-5 shrink-0 text-vermilion"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed font-medium text-ivory">
              {HOURS}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl border border-vermilion/40 px-4 py-3 transition-colors hover:bg-vermilion/10"
            >
              <MapPin
                className="h-5 w-5 shrink-0 text-vermilion"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-medium text-ivory">Get Directions</p>
                <p className="text-xs text-vermilion">Open in Maps</p>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
