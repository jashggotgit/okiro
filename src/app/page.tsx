/**
 * Main Page - Composes all Okiro Coffee Roaster sections.
 *
 * Section order per brief:
 * A. Navigation
 * B. Hero (most important)
 * C. Brand Introduction
 * D. Signature Creations
 * E. Complete Menu
 * F. Zenith - Brewing Experience
 * G. Experience / Gallery
 * H. Visit Us
 * I. Footer
 */

import { motion } from "motion/react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { BrandIntroduction } from "@/components/BrandIntroduction";
import { SignatureCreations } from "@/components/SignatureCreations";
import { CompleteMenu } from "@/components/CompleteMenu";
import { Zenith } from "@/components/Zenith";
import { ExperienceGallery } from "@/components/ExperienceGallery";
import { VisitUs } from "@/components/VisitUs";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <Navigation />

      {/* Hero - Most important section */}
      <Hero />

      {/* Brand Introduction */}
      <BrandIntroduction />

      {/* Signature Creations */}
      <SignatureCreations />

      {/* Complete Menu */}
      <CompleteMenu />

      {/* Zenith - Brewing Experience */}
      <Zenith />

      {/* Experience / Gallery */}
      <ExperienceGallery />

      {/* Visit Us */}
      <VisitUs />

      {/* Footer */}
      <Footer />
    </main>
  );
}

/*
 * Alternative export for direct routing:
 * export const page = HomePage;
 */