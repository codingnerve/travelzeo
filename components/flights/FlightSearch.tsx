"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import type { Airport } from "@/lib/mock/airports";
import { AirportField } from "./AirportField";
import {
  TravellersField,
  defaultTravellers,
  type Travellers,
} from "./TravellersField";

export type TripType = "round-trip" | "one-way" | "multi-city";

const tripTypes: { value: TripType; label: string }[] = [
  { value: "round-trip", label: "Round Trip" },
  { value: "one-way", label: "One Way" },
  { value: "multi-city", label: "Multi City" },
];

const cabinClasses = [
  { value: "economy", label: "Economy" },
  { value: "premium-economy", label: "Premium Economy" },
  { value: "business", label: "Business" },
  { value: "first", label: "First" },
];

type Segment = {
  key: string;
  from: Airport | null;
  to: Airport | null;
  departure: string;
};

const MAX_SEGMENTS = 4;

let segmentCounter = 0;

function emptySegment(): Segment {
  segmentCounter += 1;
  return {
    key: `segment-${segmentCounter}`,
    from: null,
    to: null,
    departure: "",
  };
}

export function FlightSearch({ className }: { className?: string }) {
  const router = useRouter();
  const [tripType, setTripType] = useState<TripType>("round-trip");
  const [from, setFrom] = useState<Airport | null>(null);
  const [to, setTo] = useState<Airport | null>(null);
  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [travellers, setTravellers] = useState<Travellers>(defaultTravellers);
  const [cabin, setCabin] = useState("economy");
  const [segments, setSegments] = useState<Segment[]>(() => [
    emptySegment(),
    emptySegment(),
  ]);

  const groupName = useId();
  const baseId = useId();

  function swapAirports() {
    setFrom(to);
    setTo(from);
  }

  function updateSegment(key: string, patch: Partial<Segment>) {
    setSegments((current) =>
      current.map((segment) =>
        segment.key === key ? { ...segment, ...patch } : segment,
      ),
    );
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    let slug = "new-york-to-cancun";
    if (from?.code === "LAX" && to?.code === "MEX") slug = "los-angeles-to-mexico-city";
    else if (from?.code === "DFW" && to?.code === "CUN") slug = "dallas-to-cancun";
    else if (from?.code === "ORD" && to?.code === "MEX") slug = "chicago-to-mexico-city";
    else if (from?.code === "MIA" && to?.code === "CUN") slug = "miami-to-cancun";
    else if (from?.code === "LAX" && to?.code === "SJD") slug = "los-angeles-to-cabo-san-lucas";
    else if (from?.code === "JFK" && to?.code === "CUN") slug = "new-york-to-cancun";

    router.push(`/flights/${slug}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-card border border-border bg-surface p-4 shadow-panel sm:p-6",
        className,
      )}
      aria-label="Flight search"
    >
      <fieldset>
        <legend className="sr-only">Trip type</legend>
        <div className="inline-flex rounded-full bg-surface-muted p-1">
          {tripTypes.map((option) => (
            <label
              key={option.value}
              className={cn(
                "cursor-pointer rounded-full px-3 py-1.5 text-sm font-semibold transition-colors sm:px-4",
                tripType === option.value
                  ? "bg-surface text-primary shadow-card"
                  : "text-muted hover:text-primary",
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={option.value}
                checked={tripType === option.value}
                onChange={() => setTripType(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      {tripType === "multi-city" ? (
        <div className="mt-5 space-y-4">
          {segments.map((segment, index) => (
            <div
              key={segment.key}
              className="rounded-field border border-border bg-background p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-secondary">
                  Flight {index + 1}
                </span>
                {segments.length > 2 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setSegments((current) =>
                        current.filter((item) => item.key !== segment.key),
                      )
                    }
                    className="text-xs font-semibold text-muted hover:text-error"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <AirportField
                  id={`${baseId}-seg-${index}-from`}
                  label="From"
                  icon="planeTakeoff"
                  placeholder="City or airport"
                  value={segment.from}
                  onChange={(airport) =>
                    updateSegment(segment.key, { from: airport })
                  }
                />
                <AirportField
                  id={`${baseId}-seg-${index}-to`}
                  label="To"
                  icon="planeLanding"
                  placeholder="City or airport"
                  value={segment.to}
                  onChange={(airport) => updateSegment(segment.key, { to: airport })}
                />
                <DateField
                  id={`${baseId}-seg-${index}-date`}
                  label="Departure"
                  value={segment.departure}
                  // Earliest date is clamped to today inside DateField.
                  onChange={(date) => updateSegment(segment.key, { departure: date })}
                />
              </div>
            </div>
          ))}

          {segments.length < MAX_SEGMENTS ? (
            <button
              type="button"
              onClick={() => setSegments((current) => [...current, emptySegment()])}
              className="text-sm font-semibold text-secondary hover:underline"
            >
              + Add another flight
            </button>
          ) : null}
        </div>
      ) : (
        // Four fields across only from lg: at 768px that leaves each one too
        // narrow for a city name or a full date.
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="relative grid gap-4 sm:grid-cols-2">
            <AirportField
              id={`${baseId}-from`}
              label="From"
              icon="planeTakeoff"
              placeholder="City or airport"
              value={from}
              onChange={setFrom}
            />
            <AirportField
              id={`${baseId}-to`}
              label="To"
              icon="planeLanding"
              placeholder="City or airport"
              value={to}
              onChange={setTo}
            />
            <button
              type="button"
              onClick={swapAirports}
              aria-label="Swap departure and destination"
              // Vertically centred on the input row: label (18px) + mt-1.5 (6px)
              // + half the 48px field, less half the 36px button.
              className="absolute left-1/2 top-[1.875rem] z-20 hidden size-9 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-surface text-secondary shadow-card transition-colors hover:border-secondary sm:flex"
            >
              <Icon name="swap" size={16} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <DateField
              id={`${baseId}-depart`}
              label="Departure"
              value={departure}
              onChange={setDeparture}
            />
            <DateField
              id={`${baseId}-return`}
              label="Return"
              value={tripType === "one-way" ? "" : returnDate}
              min={departure}
              disabled={tripType === "one-way"}
              hint={tripType === "one-way" ? "Not needed for one way" : undefined}
              onChange={setReturnDate}
            />
          </div>
        </div>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
        <TravellersField value={travellers} onChange={setTravellers} />

        <div>
          <label
            htmlFor={`${baseId}-cabin`}
            className="block text-xs font-bold uppercase tracking-[0.08em] text-muted"
          >
            Cabin class
          </label>
          <div className="mt-1.5 flex items-center gap-2 rounded-field border border-border bg-surface px-3 focus-within:border-secondary">
            <Icon name="seat" size={18} className="shrink-0 text-muted" />
            <select
              id={`${baseId}-cabin`}
              value={cabin}
              onChange={(event) => setCabin(event.target.value)}
              className="h-12 w-full bg-transparent text-base font-semibold text-text outline-none"
            >
              {cabinClasses.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Button type="submit" variant="accent" size="lg" className="w-full md:w-auto">
          <Icon name="search" size={18} />
          Search Flights
        </Button>
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
        <Icon name="info" size={14} className="mt-0.5 shrink-0" />
        Travelzeo takes booking requests. Fares are estimates until our team
        confirms availability with you, and no payment is taken on this website.
      </p>
    </form>
  );
}

/** Today in the browser's local timezone, as an ISO date string. */
function localToday(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function DateField({
  id,
  label,
  value,
  min,
  onChange,
  disabled = false,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  /** Earliest selectable date. Always clamped to today or later. */
  min?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  hint?: string;
}) {
  const hintId = `${id}-hint`;
  const inputRef = useRef<HTMLInputElement>(null);

  // `min` is written to the DOM rather than rendered as a prop: the earliest
  // valid date depends on the visitor's own timezone, which the server cannot
  // know without risking a hydration mismatch.
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    const today = localToday();
    input.min = min && min > today ? min : today;
  }, [min]);

  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          "block text-xs font-bold uppercase tracking-[0.08em]",
          disabled ? "text-border-strong" : "text-muted",
        )}
      >
        {label}
      </label>
      <div
        className={cn(
          "mt-1.5 flex items-center gap-2 rounded-field border px-3 focus-within:border-secondary",
          disabled ? "border-border bg-surface-muted" : "border-border bg-surface",
        )}
      >
        <Icon
          name="calendar"
          size={18}
          className={cn("shrink-0", disabled ? "text-border-strong" : "text-muted")}
        />
        <input
          id={id}
          ref={inputRef}
          type="date"
          value={value}
          disabled={disabled}
          aria-describedby={hint ? hintId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full min-w-0 bg-transparent text-base font-semibold text-text outline-none disabled:text-muted"
        />
      </div>
      {hint ? (
        <p id={hintId} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
