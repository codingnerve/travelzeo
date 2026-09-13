"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export type Travellers = {
  adults: number;
  children: number;
  infants: number;
};

export const defaultTravellers: Travellers = { adults: 1, children: 0, infants: 0 };

/** Language for the field's own copy. English unless a caller asks otherwise. */
export type Lang = "en" | "es";

const limits = {
  adults: { min: 1, max: 9 },
  children: { min: 0, max: 8 },
  infants: { min: 0, max: 4 },
} as const;

type TravellerCopy = {
  travellers: string;
  adults: { label: string; hint: string };
  children: { label: string; hint: string };
  infants: { label: string; hint: string };
  note: string;
  remove: (label: string) => string;
  add: (label: string) => string;
};

const copy: Record<Lang, TravellerCopy> = {
  en: {
    travellers: "Travellers",
    adults: { label: "Adults", hint: "12 years and over" },
    children: { label: "Children", hint: "2 to 11 years" },
    infants: { label: "Infants", hint: "Under 2 years, on lap" },
    note: "Infants travel on an adult's lap, so there cannot be more infants than adults.",
    remove: (label) => `Remove one ${label.toLowerCase()}`,
    add: (label) => `Add one ${label.toLowerCase()}`,
  },
  es: {
    travellers: "Pasajeros",
    adults: { label: "Adultos", hint: "12 años en adelante" },
    children: { label: "Niños", hint: "De 2 a 11 años" },
    infants: { label: "Bebés", hint: "Menores de 2 años, en brazos" },
    note: "Los bebés viajan en brazos de un adulto, por lo que no puede haber más bebés que adultos.",
    remove: (label) => `Quitar un ${label.toLowerCase()}`,
    add: (label) => `Agregar un ${label.toLowerCase()}`,
  },
};

export function summariseTravellers(
  { adults, children, infants }: Travellers,
  lang: Lang = "en",
): string {
  if (lang === "es") {
    const parts = [`${adults} Adulto${adults > 1 ? "s" : ""}`];
    if (children > 0) parts.push(`${children} Niño${children > 1 ? "s" : ""}`);
    if (infants > 0) parts.push(`${infants} Bebé${infants > 1 ? "s" : ""}`);
    return parts.join(", ");
  }

  const parts = [`${adults} Adult${adults > 1 ? "s" : ""}`];
  if (children > 0) parts.push(`${children} Child${children > 1 ? "ren" : ""}`);
  if (infants > 0) parts.push(`${infants} Infant${infants > 1 ? "s" : ""}`);
  return parts.join(", ");
}

export function TravellersField({
  value,
  onChange,
  lang = "en",
}: {
  value: Travellers;
  onChange: (next: Travellers) => void;
  lang?: Lang;
}) {
  const t = copy[lang];
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function step(key: keyof Travellers, delta: number) {
    const { min, max } = limits[key];
    const next = Math.min(max, Math.max(min, value[key] + delta));
    // An infant travels on an adult's lap, so infants can never exceed adults.
    const updated = { ...value, [key]: next };
    if (updated.infants > updated.adults) updated.infants = updated.adults;
    onChange(updated);
  }

  return (
    <div ref={wrapperRef} className="relative">
      <span className="block text-xs font-bold uppercase tracking-[0.08em] text-muted">
        {t.travellers}
      </span>
      <button
        type="button"
        onClick={() => setOpen((state) => !state)}
        aria-expanded={open}
        aria-controls={panelId}
        className="mt-1.5 flex h-12 w-full items-center gap-2 rounded-field border border-border bg-surface px-3 text-left"
      >
        <Icon name="users" size={18} className="shrink-0 text-muted" />
        <span className="min-w-0 flex-1 truncate text-base font-semibold text-text">
          {summariseTravellers(value, lang)}
        </span>
        <Icon
          name="chevronDown"
          size={18}
          className={cn("shrink-0 text-muted transition-transform", open && "-rotate-180")}
        />
      </button>

      {open ? (
        <div
          id={panelId}
          className="absolute left-0 right-0 top-full z-30 mt-2 rounded-card border border-border bg-surface p-4 shadow-panel sm:w-72"
        >
          <ul className="space-y-4">
            {(Object.keys(limits) as Array<keyof Travellers>).map((key) => {
              const bounds = limits[key];
              const text = t[key];
              return (
                <li key={key} className="flex items-center justify-between gap-4">
                  <span>
                    <span className="block text-sm font-semibold text-text">
                      {text.label}
                    </span>
                    <span className="block text-xs text-muted">{text.hint}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <Stepper
                      label={t.remove(text.label)}
                      symbol="minus"
                      disabled={value[key] <= bounds.min}
                      onClick={() => step(key, -1)}
                    />
                    <span
                      aria-live="polite"
                      className="w-6 text-center text-sm font-bold text-text"
                    >
                      {value[key]}
                    </span>
                    <Stepper
                      label={t.add(text.label)}
                      symbol="plus"
                      disabled={
                        value[key] >= bounds.max ||
                        (key === "infants" && value.infants >= value.adults)
                      }
                      onClick={() => step(key, 1)}
                    />
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 border-t border-border pt-3 text-xs text-muted">
            {t.note}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function Stepper({
  label,
  symbol,
  disabled,
  onClick,
}: {
  label: string;
  symbol: "plus" | "minus";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex size-8 items-center justify-center rounded-full border border-border-strong text-primary transition-colors enabled:hover:border-secondary enabled:hover:text-secondary disabled:opacity-40"
    >
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M3 8h10" />
        {symbol === "plus" ? <path d="M8 3v10" /> : null}
      </svg>
    </button>
  );
}
