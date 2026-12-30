import Image from "next/image";
import { ChevronDown } from "lucide-react";

/**
 * ImagePlaceholder - Reusable placeholder for future photography.
 * Design matches Okiro's visual language: warm ivory background,
 * subtle vermilion borders, original cloud motifs.
 *
 * Props:
 * - size: "hero" | "drink" | "food" | "interior" | "gallery"
 * - label: show "Image Placeholder" text (dev-only default true)
 * - alt: accessible alt text (for future replacement)
 * - className: additional Tailwind classes
 * - style: additional inline styles
 */
export interface ImagePlaceholderProps {
  size:
    | "hero"
    | "drink"
    | "food"
    | "interior"
    | "gallery"
    | { width: number; height: number };
  alt: string;
  label?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/** SVG cloud motif - small decorative cloud */
const CloudMotif = ({
  className,
  size = 40,
}: { className?: string; size?: number }) => {
  const cloudPath = `
    M12 2c-3.3 0-6 2.7-6 6v6h12v-6c0-3.3-2.7-6-6-6zm0 14c-2.2 0-4-1.8-4-4v-4h8v4c0 2.2-1.8 4-4 4zm-6-10c-1.1 0-2 .9-2 2v4h2v-2c0-1.1-.9-2-2-2zm12 4v-2h2v2c0 1.1-.9 2-2 2zm-2-10c1.1 0 2 .9 2 2v2h-2v-2c0-1.1-.9-2-2-2zM2 4v2h2v2H4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2v-2H4c-1.1 0-2-.9-2-2V4c0-1.1-.9-2-2-2H2z
  `;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--color-vermilion, #d94b3f)"
      strokeWidth={1.5}
    >
      <path d={cloudPath} />
    </svg>
  );
};

/** Wave motif path for decorative backgrounds */
const WaveMotif = ({
  className,
  size = 60,
}: { className?: string; size?: number }) => {
  const wavePath = `
    M0,30
    Q15,0 30,30
    L30,60
    Q15,90 0,60
    Z
  `;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 30 60"
      fill="none"
      stroke="var(--color-vermilion, #d94b3f)"
      strokeWidth={1}
    >
      <path d={wavePath} />
    </svg>
  );
};

/** Original SVG cloud motif component */
export const CloudPattern = ({
  size = 40,
  color = "var(--color-vermilion, #d94b3f)",
  className,
}: { size?: number; color?: string; className?: string }) => {
  const cloudPath = `
    M12 2c-3.3 0-6 2.7-6 6v6h12v-6c0-3.3-2.7-6-6-6zm0 14c-2.2 0-4-1.8-4-4v-4h8v4c0 2.2-1.8 4-4 4zm-6-10c-1.1 0-2 .9-2 2v4h2v-2c0-1.1-.9-2-2-2zm12 4v-2h2v2c0 1.1-.9 2-2 2zm-2-10c1.1 0 2 .9 2 2v2h-2v-2c0-1.1-.9-2-2-2zM2 4v2h2v2H4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2H2z
  `;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      className={className}
    >
      <path d={cloudPath} />
    </svg>
  );
};

/** Wave pattern component */
export const WavePattern = ({
  size = 60,
  color = "var(--color-vermilion, #d94b3f)",
  className,
}: { size?: number; color?: string; className?: string }) => {
  const wavePath = `M0,30 Q15,0 30,30 L30,60 Q15,90 0,60 Z`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 30 60"
      fill="none"
      stroke={color}
      strokeWidth={1}
      className={className}
    >
      <path d={wavePath} />
    </svg>
  );
};

/** ImagePlaceholder component */
export function ImagePlaceholder({
  size: sizeProp,
  alt,
  label = process.env.NODE_ENV !== "production",
  className: userClassName,
  style,
}: ImagePlaceholderProps) {
  /** Map size names to dimensions */
  const sizeMap: Record<string, { width: number; height: number }> = {
    hero: { width: 1600, height: 800 },
    drink: { width: 600, height: 400 },
    food: { width: 600, height: 400 },
    interior: { width: 800, height: 600 },
    gallery: { width: 800, height: 600 },
  };

  const dimensions = typeof sizeProp === "object"
    ? sizeProp
    : sizeMap[sizeProp] || sizeMap.hero;

  const imgStyle: React.CSSProperties = {
    width: dimensions.width,
    height: dimensions.height,
    backgroundColor: "var(--color-ivory, #f5f0e7)",
    border: "1px solid var(--color-vermilion, #d94b3f)",
    position: "relative",
    overflow: "hidden",
    ...style,
  };

  const labelStyle: React.CSSProperties = {
    position: "absolute",
    bottom: 12,
    left: 12,
    background: "rgba(36, 27, 24, 0.8)",
    color: "var(--color-ivory, #f5f0e7)",
    padding: "8px 12px",
    borderRadius: "4px",
    fontSize: "12px",
    fontFamily: "var(--font-mono, DM Mono), monospace",
    textTransform: "uppercase",
    letterSpacing: "1px",
  };

  const labelText = label ? "Image Placeholder" : undefined;

  return (
    <div
      style={imgStyle}
      className={userClassName}
      aria-label={alt}
    >
      {/* Decorative cloud motif in the hero */}
      {dimensions.width >= 800 && (
        <CloudPattern
          size={60}
          color="rgba(217, 75, 63, 0.15)"
          className="absolute top-0 left-0 opacity-20"
        />
      )}
      <span
        style={labelStyle}
        aria-live="polite"
      >
        {labelText}
      </span>
      {/* Future: <Image src="/placeholder.jpg" alt={alt} width={dimensions.width} height={dimensions.height} fill /> */}
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #f5f0e7 0%, #e7a095 100%)",
          borderRadius: "4px",
        }}
      />
    </div>
  );
}
