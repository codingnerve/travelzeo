"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { searchAirports, type Airport } from "@/lib/mock/airports";
import { cn } from "@/lib/utils";

/** Language for the strings the field owns. Its label and placeholder come from the caller. */
type Lang = "en" | "es";

const copy: Record<Lang, { empty: string; suggestions: (label: string) => string }> = {
  en: {
    empty: "No matching airports.",
    suggestions: (label) => `${label} suggestions`,
  },
  es: {
    empty: "No se encontraron aeropuertos.",
    suggestions: (label) => `Sugerencias de ${label.toLowerCase()}`,
  },
};

/**
 * Accessible airport combobox: text input + filtered listbox.
 * Follows the WAI-ARIA combobox pattern so it is usable by keyboard alone.
 */
export function AirportField({
  id,
  label,
  icon,
  value,
  onChange,
  placeholder,
  error,
  lang = "en",
}: {
  id: string;
  label: string;
  icon: IconName;
  value: Airport | null;
  onChange: (airport: Airport | null) => void;
  placeholder?: string;
  error?: string;
  lang?: Lang;
}) {
  const t = copy[lang];
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const errorId = `${id}-error`;

  const results = useMemo(() => searchAirports(query), [query]);

  // The input shows the chosen airport until the user starts typing again.
  const displayValue = open ? query : value ? `${value.city} (${value.code})` : "";

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  function select(airport: Airport) {
    onChange(airport);
    setQuery("");
    setOpen(false);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(0);
        return;
      }
      const delta = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => {
        const next = index + delta;
        if (next < 0) return results.length - 1;
        if (next >= results.length) return 0;
        return next;
      });
      return;
    }

    if (event.key === "Enter" && open && results[activeIndex]) {
      event.preventDefault();
      select(results[activeIndex]);
      return;
    }

    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      setQuery("");
    }
  }

  return (
    <div ref={wrapperRef} className="relative">
      <label
        htmlFor={id}
        className="block text-xs font-bold uppercase tracking-[0.08em] text-muted"
      >
        {label}
      </label>

      <div
        className={cn(
          "mt-1.5 flex items-center gap-2 rounded-field border bg-surface px-3 transition-colors focus-within:border-secondary",
          error ? "border-error" : "border-border",
        )}
      >
        <Icon name={icon} size={18} className="shrink-0 text-muted" />
        <input
          id={id}
          type="text"
          role="combobox"
          autoComplete="off"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          aria-activedescendant={
            open && results[activeIndex] ? `${listId}-${results[activeIndex].code}` : undefined
          }
          placeholder={placeholder}
          value={displayValue}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onFocus={() => {
            setQuery("");
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
          className="h-12 w-full min-w-0 bg-transparent text-base font-semibold text-text outline-none placeholder:font-normal placeholder:text-muted"
        />
      </div>

      {value && !open ? (
        <p className="mt-1 truncate text-xs text-muted">{value.name}</p>
      ) : null}

      {error ? (
        <p id={errorId} className="mt-1 text-xs font-medium text-error">
          {error}
        </p>
      ) : null}

      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={t.suggestions(label)}
          className="absolute left-0 right-0 top-full z-30 mt-2 max-h-72 overflow-y-auto rounded-card border border-border bg-surface py-1 shadow-panel"
        >
          {results.length === 0 ? (
            <li className="px-4 py-3 text-sm text-muted">{t.empty}</li>
          ) : (
            results.map((airport, index) => (
              <li key={airport.code} id={`${listId}-${airport.code}`} role="option" aria-selected={index === activeIndex}>
                <button
                  type="button"
                  // Keep focus on the input so the combobox keeps its ARIA state.
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => select(airport)}
                  className={cn(
                    "flex w-full items-center gap-3 px-4 py-2.5 text-left",
                    index === activeIndex ? "bg-secondary-soft" : "bg-transparent",
                  )}
                >
                  <span className="w-10 shrink-0 text-sm font-bold text-secondary">
                    {airport.code}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-text">
                      {airport.city}, {airport.country}
                    </span>
                    <span className="block truncate text-xs text-muted">{airport.name}</span>
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
