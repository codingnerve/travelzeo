import Image from "next/image";
import { hasImage, type ImageAccent, type ImageRef } from "@/lib/images";
import { cn } from "@/lib/utils";

const placeholderTone: Record<ImageAccent, string> = {
  primary: "bg-primary-soft text-primary",
  secondary: "bg-secondary-soft text-secondary",
  accent: "bg-accent-soft text-warning",
};

/**
 * Renders a real image when one is configured, and a branded placeholder when
 * it is not. This keeps content files free of image plumbing and means adding
 * real photography later is a data change, not a component change.
 */
export function Media({
  image,
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  label,
  priority = false,
}: {
  image: ImageRef;
  className?: string;
  sizes?: string;
  /** Short text shown inside the placeholder, e.g. a city name. */
  label?: string;
  priority?: boolean;
}) {
  const tone = placeholderTone[image.accent ?? "primary"];

  return (
    <div className={cn("relative overflow-hidden bg-surface-muted", className)}>
      {hasImage(image) ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className={cn("absolute inset-0 flex items-end p-4", tone)} role="presentation">
          <svg
            className="absolute inset-0 h-full w-full opacity-30"
            viewBox="0 0 200 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 96 L48 66 L92 88 L134 54 L200 82 L200 120 L0 120 Z"
              fill="currentColor"
              opacity="0.35"
            />
            <path
              d="M0 108 L56 84 L104 102 L152 76 L200 96 L200 120 L0 120 Z"
              fill="currentColor"
              opacity="0.5"
            />
            <circle cx="158" cy="28" r="12" fill="currentColor" opacity="0.35" />
          </svg>
          {label ? (
            <span className="relative text-sm font-semibold">{label}</span>
          ) : null}
        </div>
      )}
    </div>
  );
}
