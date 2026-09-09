"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { Icon } from "@/components/ui/Icon";
import { destinations } from "@/lib/mock/destinations";

export function FeaturedDestinations() {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 4;

  const visibleDestinations = [
    ...destinations.slice(startIndex, startIndex + itemsPerPage),
    ...destinations.slice(0, Math.max(0, (startIndex + itemsPerPage) - destinations.length)),
  ];

  const handlePrev = () => {
    setStartIndex((prev) => (prev > 0 ? prev - 1 : destinations.length - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev < destinations.length - 1 ? prev + 1 : 0));
  };

  return (
    <section className="bg-surface py-14 sm:py-16 border-t border-border">
      <Container>
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
              Look for your Next <span className="text-accent font-extrabold">Destination Here</span>
            </h2>
          </div>

          {/* Top Right Carousel Control Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous destination"
              className="flex size-10 items-center justify-center rounded-full bg-primary text-white shadow-card hover:bg-secondary transition-colors"
            >
              <Icon name="arrowLeft" size={18} />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next destination"
              className="flex size-10 items-center justify-center rounded-full bg-primary text-white shadow-card hover:bg-secondary transition-colors"
            >
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleDestinations.map((dest) => (
            <article
              key={dest.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-card border border-border bg-surface shadow-card transition-all duration-300 hover:shadow-raised hover:border-secondary"
            >
              <div>
                {/* Image Container with Rating Badge */}
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <Media
                    image={dest.image}
                    label={dest.city}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Top-Right Rating Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-surface/95 px-2.5 py-1 text-xs font-bold text-primary shadow-card backdrop-blur-md">
                    <Icon name="star" size={13} className="text-accent" />
                    <span>{dest.rating}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  {/* Duration Badge */}
                  <span className="inline-block rounded-full bg-secondary-soft text-secondary border border-secondary/20 px-3 py-1 text-[11px] font-bold">
                    {dest.duration}
                  </span>

                  {/* City & Country */}
                  <h3 className="mt-2.5 text-lg font-extrabold text-primary">
                    {dest.city}, {dest.country}
                  </h3>

                  {/* Checklist Highlights */}
                  <ul className="mt-3.5 space-y-2 text-xs font-medium text-text">
                    {dest.checklistPoints.slice(0, 4).map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary text-white mt-0.5">
                          <Icon name="check" size={10} strokeWidth={3} />
                        </span>
                        <span className="leading-tight text-text font-semibold">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Book Now Button */}
              <div className="p-5 pt-0">
                <Link href={`/destinations/${dest.slug}`}>
                  <button className="w-fit rounded-field bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-card transition-colors hover:bg-secondary">
                    Book Now
                  </button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
