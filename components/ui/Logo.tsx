import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
  variant = "default",
}: {
  className?: string;
  href?: string;
  variant?: "default" | "light";
}) {
  const isLight = variant === "light";

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className,
      )}
      aria-label="Travelzeo home"
    >
      <div
        className={cn(
          "relative flex items-center justify-center transition-all",
          isLight && "rounded-lg bg-white/95 px-2.5 py-1 shadow-sm backdrop-blur-sm hover:bg-white"
        )}
      >
        <Image
          src="/logo.png"
          alt="Travelzeo - Journeys Beyond Boundaries"
          width={400}
          height={160}
          className={cn(
            "h-9 sm:h-10 w-auto object-contain",
            isLight ? "h-8 sm:h-9" : ""
          )}
          priority
        />
      </div>
    </Link>
  );
}



