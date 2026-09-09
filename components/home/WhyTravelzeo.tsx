"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

function DealsSvg() {
  return (
    <svg viewBox="0 0 48 48" width="30" height="30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 28L28 12H38V22L22 38L12 28Z" fill="url(#dealsGrad)" stroke="#1677a8" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="32" cy="18" r="2.5" fill="#f5a623" />
      <path d="M18 26L22 22M22 30L26 26" stroke="#0b3a53" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 34L38 38L34 30" stroke="#f5a623" strokeWidth="2" strokeLinecap="round" />
      <defs>
        <linearGradient id="dealsGrad" x1="12" y1="12" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e0f2fe" />
          <stop offset="1" stopColor="#bae6fd" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SupportSvg() {
  return (
    <svg viewBox="0 0 48 48" width="30" height="30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 24C10 16.268 16.268 10 24 10C31.732 10 38 16.268 38 24V32" stroke="#0b3a53" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="8" y="22" width="6" height="12" rx="3" fill="#1677a8" stroke="#0b3a53" strokeWidth="2" />
      <rect x="34" y="22" width="6" height="12" rx="3" fill="#1677a8" stroke="#0b3a53" strokeWidth="2" />
      <path d="M36 32C36 36 32 38 26 38H24" stroke="#f5a623" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="23" cy="38" r="2.5" fill="#f5a623" />
    </svg>
  );
}

function FlexibilitySvg() {
  return (
    <svg viewBox="0 0 48 48" width="30" height="30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="12" width="28" height="26" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
      <path d="M10 18H38" stroke="#d97706" strokeWidth="2" />
      <path d="M16 8V14M32 8V14" stroke="#0b3a53" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="27" r="6" fill="#ffffff" stroke="#f5a623" strokeWidth="2" />
      <path d="M24 24V27L26 29" stroke="#0b3a53" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SecuritySvg() {
  return (
    <svg viewBox="0 0 48 48" width="30" height="30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 8L36 13V23C36 31 29 37 24 40C19 37 12 31 12 23V13L24 8Z" fill="url(#secGrad)" stroke="#0b3a53" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M18 24L22 28L30 18" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="secGrad" x1="12" y1="8" x2="36" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ecfdf5" />
          <stop offset="1" stopColor="#d1fae5" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const decorativeFeatures = [
  {
    id: "01",
    title: "More Places, Better Deals",
    description: "Travel to your heart's content with our incredible verified flight options.",
    bgColor: "bg-secondary-soft",
    borderColor: "border-secondary/20",
    numberColor: "text-secondary",
    badgeBg: "bg-surface",
    barColor: "bg-secondary",
    titleColor: "text-primary",
    svg: <DealsSvg />,
  },
  {
    id: "02",
    title: "Constant Support",
    description: "Call our dedicated travel team anytime if you face any hiccups on your trip.",
    bgColor: "bg-primary-soft",
    borderColor: "border-primary/20",
    numberColor: "text-primary",
    badgeBg: "bg-surface",
    barColor: "bg-primary",
    titleColor: "text-primary",
    svg: <SupportSvg />,
  },
  {
    id: "03",
    title: "Travel Freely with Better Flexibility",
    description: "Book with total confidence and customize flight dates on your own terms.",
    bgColor: "bg-accent-soft",
    borderColor: "border-accent/30",
    numberColor: "text-warning",
    badgeBg: "bg-surface",
    barColor: "bg-accent",
    titleColor: "text-primary",
    svg: <FlexibilitySvg />,
  },
  {
    id: "04",
    title: "Security at Every Step",
    description: "Submit booking requests without online charges; pricing is verified before ticket issuance.",
    bgColor: "bg-surface-muted",
    borderColor: "border-border-strong",
    numberColor: "text-primary",
    badgeBg: "bg-surface",
    barColor: "bg-secondary",
    titleColor: "text-primary",
    svg: <SecuritySvg />,
  },
];

export function WhyTravelzeo() {
  const [, setScrollIndex] = useState(0);

  const handlePrev = () => {
    setScrollIndex((prev) => (prev > 0 ? prev - 1 : decorativeFeatures.length - 1));
  };

  const handleNext = () => {
    setScrollIndex((prev) => (prev < decorativeFeatures.length - 1 ? prev + 1 : 0));
  };

  return (
    <section className="relative py-16 overflow-hidden bg-background border-y border-border">
      {/* Decorative Watermark Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.25] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M40 0 L80 40 L40 80 L0 40 Z' fill='none' stroke='%23cbd5e1' stroke-width='0.75'/%3E%3Ccircle cx='40' cy='40' r='18' fill='none' stroke='%23cbd5e1' stroke-width='0.5'/%3E%3Ccircle cx='40' cy='40' r='8' fill='none' stroke='%23cbd5e1' stroke-width='0.5'/%3E%3Cpath d='M40 10 L40 70 M10 40 L70 40' stroke='%23e2e8f0' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '70px 70px'
        }}
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
              Travel with Us for the <span className="text-accent font-extrabold">Best Experience</span>
            </h2>
          </div>

          {/* Top Right Carousel Control Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous feature"
              className="flex size-10 items-center justify-center rounded-full bg-primary text-white shadow-card hover:bg-secondary transition-colors cursor-pointer"
            >
              <Icon name="arrowLeft" size={18} />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next feature"
              className="flex size-10 items-center justify-center rounded-full bg-primary text-white shadow-card hover:bg-secondary transition-colors cursor-pointer"
            >
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {decorativeFeatures.map((item) => (
            <div
              key={item.id}
              className={`${item.bgColor} ${item.borderColor} border rounded-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-raised flex flex-col justify-between min-h-[220px]`}
            >
              {/* Header: Number & Custom SVG Badge */}
              <div className="flex items-center justify-between">
                <span className={`text-4xl font-extrabold font-mono tracking-tighter ${item.numberColor}`}>
                  {item.id}.
                </span>
                <span className={`flex size-12 items-center justify-center rounded-full ${item.badgeBg} shadow-card`}>
                  {item.svg}
                </span>
              </div>

              {/* Body: Title with Bar Indicator & Description */}
              <div className="mt-8 space-y-2">
                <h3 className={`text-base font-bold ${item.titleColor} flex items-start gap-2`}>
                  <span className={`inline-block w-1 h-4 ${item.barColor} rounded-full shrink-0 mt-1`} />
                  <span>{item.title}</span>
                </h3>
                <p className="text-xs text-muted leading-relaxed pl-3 font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
