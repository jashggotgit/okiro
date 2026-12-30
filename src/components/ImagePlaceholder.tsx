import type { CSSProperties } from "react";

/**
 * ImagePlaceholder - Reusable placeholder for future photography.
 * Design matches Okiro's visual language: warm ivory background,
 * subtle vermilion borders, original cloud motifs.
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
  style?: CSSProperties;
}

const SIZE_MAP: Record<string, { width: number; height: number }> = {
  hero: { width: 1600, height: 1000 },
  drink: { width: 600, height: 400 },
  food: { width: 600, height: 400 },
  interior: { width: 800, height: 600 },
  gallery: { width: 800, height: 600 },
};

/** Original SVG cloud motif component */
export function CloudPattern({
  size = 40,
  color = "var(--color-vermilion)",
  className,
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A5.5 5.5 0 0 0 7.7 8.4 4 4 0 0 0 6.5 19Z" />
    </svg>
  );
}

/** Wave pattern component */
export function WavePattern({
  size = 60,
  color = "var(--color-vermilion)",
  className,
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={Math.round(size / 2)}
      viewBox="0 0 120 60"
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M0 30 Q 15 10 30 30 T 60 30 T 90 30 T 120 30" />
      <path d="M0 44 Q 15 24 30 44 T 60 44 T 90 44 T 120 44" />
    </svg>
  );
}

/** ImagePlaceholder component */
export function ImagePlaceholder({
  size: sizeProp,
  alt,
  label = process.env.NODE_ENV !== "production",
  className = "",
  style,
}: ImagePlaceholderProps) {
  const dimensions =
    typeof sizeProp === "object"
      ? sizeProp
      : SIZE_MAP[sizeProp] || SIZE_MAP.hero;

  const containerStyle: CSSProperties = {
    width: "100%",
    aspectRatio: `${dimensions.width} / ${dimensions.height}`,
    ...style,
  };

  return (
    <div
      style={containerStyle}
      className={`relative overflow-hidden rounded-2xl border border-vermilion/25 bg-gradient-to-br from-ivory via-sand/40 to-coral/30 ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <CloudPattern
          size={Math.min(72, Math.round(dimensions.width / 10))}
          color="rgba(217, 75, 63, 0.18)"
        />
      </div>

      {label && (
        <span className="absolute bottom-3 left-3 z-10 rounded bg-espresso/80 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ivory">
          Image Placeholder
        </span>
      )}
    </div>
  );
}

export default ImagePlaceholder;
