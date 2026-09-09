/**
 * Image abstraction.
 *
 * Content files reference images through `ImageRef` rather than a raw URL. Until
 * licensed photography is available, `src` stays `null` and the `Media`
 * component renders a branded placeholder. Dropping a real file into `/public`
 * and setting `src` is then the only change required.
 */
export type ImageAccent = "primary" | "secondary" | "accent";

export type ImageRef = {
  /** Path under /public, or a configured remote URL. `null` renders a placeholder. */
  src: string | null;
  /** Required. Describes the image for assistive technology. */
  alt: string;
  /** Placeholder tint, so a grid of cards stays visually varied. */
  accent?: ImageAccent;
  width?: number;
  height?: number;
};

export function hasImage(ref: ImageRef): ref is ImageRef & { src: string } {
  return typeof ref.src === "string" && ref.src.length > 0;
}
