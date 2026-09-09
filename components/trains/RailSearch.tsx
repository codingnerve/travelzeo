"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import type { TrainStation } from "@/lib/mock/trains";

type TripType = "return" | "one-way";

/**
 * Rail journey search.
 *
 * Like the flight widget, this is the interactive UI only: there is no rail
 * results page yet, so submitting does not navigate. Wire it to a results route
 * (or to the booking-request flow) when that exists.
 */
export function RailSearch({
  stations,
  title = "Book rail trips with trusted operators",
  subtitle = "Compare train routes, flexible dates and passenger options for city-to-city travel.",
  defaultFrom,
  defaultTo,
  className,
}: {
  stations: TrainStation[];
  title?: string;
  subtitle?: string;
  defaultFrom?: string;
  defaultTo?: string;
  className?: string;
}) {
  const [tripType, setTripType] = useState<TripType>("return");
  const [from, setFrom] = useState(defaultFrom ?? "");
  const [to, setTo] = useState(defaultTo ?? "");
  const [depart, setDepart] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [travellers, setTravellers] = useState("1");
  const [directOnly, setDirectOnly] = useState(false);

  const baseId = useId();
  const groupName = useId();
  const listId = `${baseId}-stations`;

  function swapStations() {
    setFrom(to);
    setTo(from);
  }

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      aria-label="Rail search"
      className={cn(
        "rounded-card border border-border bg-surface p-4 shadow-panel sm:p-6",
        className,
      )}
    >
      <div>
        <h2 className="text-xl sm:text-2xl">{title}</h2>
        <p className="mt-1.5 text-sm text-muted">{subtitle}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <fieldset>
          <legend className="sr-only">Trip type</legend>
          <div className="inline-flex rounded-full bg-surface-muted p-1">
            {(
              [
                { value: "return", label: "Return" },
                { value: "one-way", label: "One-way" },
              ] as const
            ).map((option) => (
              <label
                key={option.value}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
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

        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-muted">
          <input
            type="checkbox"
            checked={directOnly}
            onChange={(event) => setDirectOnly(event.target.checked)}
            className="size-4 rounded border-border-strong"
          />
          Direct trains only
        </label>
      </div>

      {/* Shared station list keeps both fields in sync with the operator's network. */}
      <datalist id={listId}>
        {stations.map((station) => (
          <option key={station.code} value={`${station.name} (${station.code})`}>
            {station.city}
          </option>
        ))}
      </datalist>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="relative grid gap-4 sm:grid-cols-2">
          <StationField
            id={`${baseId}-from`}
            label="Departing from"
            listId={listId}
            value={from}
            onChange={setFrom}
          />
          <StationField
            id={`${baseId}-to`}
            label="Arriving to"
            listId={listId}
            value={to}
            onChange={setTo}
          />
          <button
            type="button"
            onClick={swapStations}
            aria-label="Swap departure and arrival stations"
            className="absolute left-1/2 top-[1.875rem] z-20 hidden size-9 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-surface text-secondary shadow-card transition-colors hover:border-secondary sm:flex"
          >
            <Icon name="swap" size={16} />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <RailDateField
            id={`${baseId}-depart`}
            label="Depart"
            value={depart}
            onChange={setDepart}
          />
          <RailDateField
            id={`${baseId}-return`}
            label="Return"
            value={tripType === "one-way" ? "" : returnDate}
            min={depart}
            disabled={tripType === "one-way"}
            hint={tripType === "one-way" ? "Not needed for one-way" : undefined}
            onChange={setReturnDate}
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="sm:max-w-56">
          <label
            htmlFor={`${baseId}-travellers`}
            className="block text-xs font-bold uppercase tracking-[0.08em] text-muted"
          >
            Travellers
          </label>
          <div className="mt-1.5 flex items-center gap-2 rounded-field border border-border bg-surface px-3 focus-within:border-secondary">
            <Icon name="users" size={18} className="shrink-0 text-muted" />
            <select
              id={`${baseId}-travellers`}
              value={travellers}
              onChange={(event) => setTravellers(event.target.value)}
              className="h-12 w-full bg-transparent text-base font-semibold text-text outline-none"
            >
              {[1, 2, 3, 4, 5, 6].map((count) => (
                <option key={count} value={String(count)}>
                  {count} {count === 1 ? "passenger" : "passengers"}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Button type="submit" variant="accent" size="lg" className="w-full sm:w-auto">
          <Icon name="search" size={18} />
          Search
        </Button>
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
        <Icon name="info" size={14} className="mt-0.5 shrink-0" />
        Rail searches are sent to our team as a request. Fares and schedules are
        confirmed with you before anything is booked, and no payment is taken on
        this website.
      </p>
    </form>
  );
}

function StationField({
  id,
  label,
  listId,
  value,
  onChange,
}: {
  id: string;
  label: string;
  listId: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-bold uppercase tracking-[0.08em] text-muted"
      >
        {label}
      </label>
      <div className="mt-1.5 flex items-center gap-2 rounded-field border border-border bg-surface px-3 focus-within:border-secondary">
        <Icon name="train" size={18} className="shrink-0 text-muted" />
        <input
          id={id}
          type="text"
          list={listId}
          autoComplete="off"
          placeholder="City or station"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full min-w-0 bg-transparent text-base font-semibold text-text outline-none placeholder:font-normal placeholder:text-muted"
        />
      </div>
    </div>
  );
}

/** Today in the browser's local timezone, as an ISO date string. */
function localToday(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function RailDateField({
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
  min?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  hint?: string;
}) {
  const hintId = `${id}-hint`;
  const inputRef = useRef<HTMLInputElement>(null);

  // Written to the DOM rather than rendered: the earliest valid date depends on
  // the visitor's timezone, which the server cannot know without risking a
  // hydration mismatch.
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
          "mt-1.5 flex items-center gap-2 rounded-field border border-border px-3 focus-within:border-secondary",
          disabled ? "bg-surface-muted" : "bg-surface",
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
