"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/** 30-minute increments across the day, value in 24h, label in 12h. */
const timeOptions = Array.from({ length: 48 }, (_, index) => {
  const hour = Math.floor(index / 2);
  const minute = index % 2 === 0 ? "00" : "30";
  const suffix = hour < 12 ? "AM" : "PM";
  const display = hour % 12 === 0 ? 12 : hour % 12;
  return {
    value: `${String(hour).padStart(2, "0")}:${minute}`,
    label: `${display}:${minute} ${suffix}`,
  };
});

/**
 * Car rental search.
 *
 * The interactive UI only: there is no rental results page, so submitting does
 * not navigate. Wire it to a results route or the booking-request flow when one
 * exists.
 */
export function CarSearch({
  locations,
  title = "Hit the road with a car that suits the trip",
  subtitle = "Compare rental options, pick-up points and flexible collection times across our guides.",
  className,
}: {
  locations: string[];
  title?: string;
  subtitle?: string;
  className?: string;
}) {
  const [sameLocation, setSameLocation] = useState(true);
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("10:00");
  const [dropoffDate, setDropoffDate] = useState("");
  const [dropoffTime, setDropoffTime] = useState("10:00");

  const baseId = useId();
  const listId = `${baseId}-locations`;

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      aria-label="Car rental search"
      className={cn(
        "rounded-card border border-border bg-surface p-4 shadow-panel sm:p-6",
        className,
      )}
    >
      <div>
        <h2 className="text-xl sm:text-2xl">{title}</h2>
        <p className="mt-1.5 text-sm text-muted">{subtitle}</p>
      </div>

      <label className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-text">
        <input
          type="checkbox"
          checked={sameLocation}
          onChange={(event) => setSameLocation(event.target.checked)}
          className="size-4 rounded border-border-strong"
        />
        Return to same location
      </label>

      <datalist id={listId}>
        {locations.map((location) => (
          <option key={location} value={location} />
        ))}
      </datalist>

      <div className="mt-4 grid gap-4">
        <div className={cn("grid gap-4", !sameLocation && "sm:grid-cols-2")}>
          <LocationField
            id={`${baseId}-pickup`}
            label="Pick-up location"
            listId={listId}
            value={pickupLocation}
            onChange={setPickupLocation}
          />
          {/* Only asked for when the car is not coming back to the same place. */}
          {!sameLocation ? (
            <LocationField
              id={`${baseId}-dropoff-location`}
              label="Drop-off location"
              listId={listId}
              value={dropoffLocation}
              onChange={setDropoffLocation}
            />
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <CarDateField
            id={`${baseId}-pickup-date`}
            label="Pick-up date"
            value={pickupDate}
            onChange={setPickupDate}
          />
          <TimeField
            id={`${baseId}-pickup-time`}
            label="Time"
            value={pickupTime}
            onChange={setPickupTime}
          />
          <CarDateField
            id={`${baseId}-dropoff-date`}
            label="Drop-off date"
            value={dropoffDate}
            min={pickupDate}
            onChange={setDropoffDate}
          />
          <TimeField
            id={`${baseId}-dropoff-time`}
            label="Time"
            value={dropoffTime}
            onChange={setDropoffTime}
          />
        </div>
      </div>

      <div className="mt-5 flex justify-end">
        <Button type="submit" variant="accent" size="lg" className="w-full sm:w-auto">
          <Icon name="search" size={18} />
          Search
        </Button>
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
        <Icon name="info" size={14} className="mt-0.5 shrink-0" />
        Rental searches reach our team as a request. Vehicle availability and the
        final rate are set by the rental company and confirmed with you before any
        booking is made. No payment is taken on this website.
      </p>
    </form>
  );
}

function LocationField({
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
        <Icon name="mapPin" size={18} className="shrink-0 text-muted" />
        <input
          id={id}
          type="text"
          list={listId}
          autoComplete="off"
          placeholder="City, airport or address"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full min-w-0 bg-transparent text-base font-semibold text-text outline-none placeholder:font-normal placeholder:text-muted"
        />
      </div>
    </div>
  );
}

function TimeField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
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
        <Icon name="clock" size={18} className="shrink-0 text-muted" />
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full bg-transparent text-base font-semibold text-text outline-none"
        >
          {timeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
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

function CarDateField({
  id,
  label,
  value,
  min,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  min?: string;
  onChange: (value: string) => void;
}) {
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
        className="block text-xs font-bold uppercase tracking-[0.08em] text-muted"
      >
        {label}
      </label>
      <div className="mt-1.5 flex items-center gap-2 rounded-field border border-border bg-surface px-3 focus-within:border-secondary">
        <Icon name="calendar" size={18} className="shrink-0 text-muted" />
        <input
          id={id}
          ref={inputRef}
          type="date"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full min-w-0 bg-transparent text-base font-semibold text-text outline-none"
        />
      </div>
    </div>
  );
}
