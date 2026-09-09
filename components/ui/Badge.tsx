import { cn } from "@/lib/utils";

type Tone = "neutral" | "brand" | "accent" | "success" | "error";

const tones: Record<Tone, string> = {
  neutral: "bg-surface-muted text-muted",
  brand: "bg-secondary-soft text-secondary",
  accent: "bg-accent-soft text-warning",
  success: "bg-success-soft text-success",
  error: "bg-error-soft text-error",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
