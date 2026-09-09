import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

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
        "inline-flex items-center gap-2 rounded-sm text-xl font-extrabold tracking-tight group",
        isLight ? "text-white" : "text-primary",
        className,
      )}
      aria-label="Travelzeo home"
    >
      <span className={cn(
        "flex size-7 items-center justify-center rounded-full transition-transform group-hover:scale-110 shrink-0",
        isLight ? "bg-accent text-slate-900 shadow-sm" : "bg-primary text-white shadow-sm"
      )}>
        <Icon name="plane" size={14} className="-rotate-45" />
      </span>
      <span className="inline-flex items-baseline gap-0.5">
        <span>TRAVEL</span>
        <span className={isLight ? "text-sky-300" : "text-secondary"}>ZEO</span>
        <span aria-hidden="true" className="mb-1 size-1.5 rounded-full bg-accent" />
      </span>
    </Link>
  );
}


