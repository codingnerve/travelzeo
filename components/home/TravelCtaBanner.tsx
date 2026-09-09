"use client";

import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { salesPhone } from "@/lib/site";

export function TravelCtaBanner() {
  return (
    <section className="relative py-8 overflow-hidden bg-primary text-white border-y border-primary-hover shadow-panel">
      {/* Background Subtle Ambient Brand Glows */}
      <div className="absolute -left-16 -top-16 size-56 rounded-full bg-secondary/30 blur-3xl pointer-events-none" />
      <div className="absolute -right-16 -bottom-16 size-56 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Headline & Subtext */}
          <div className="text-center lg:text-left space-y-1 max-w-2xl">
            <h2 className="text-xl font-extrabold sm:text-2xl lg:text-3xl tracking-tight leading-snug text-white">
              Still Stuck With <span className="text-primary-soft">&ldquo;Maybe Next Time?&rdquo;</span>
              <span className="block text-accent font-extrabold text-lg sm:text-xl lg:text-2xl mt-0.5">
                Make it Happen Now, The World is Waiting For You!
              </span>
            </h2>
            <p className="text-xs text-primary-soft font-medium">
              Reach out to us to get the best flight deals & plan your perfect trip with zero upfront fees.
            </p>
          </div>

          {/* Compact Action Buttons & Phone Pill */}
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={salesPhone.href}
              className="group inline-flex items-center gap-2.5 rounded-full bg-primary-hover border border-secondary/40 px-5 py-2.5 text-sm font-bold text-white shadow-card transition-all hover:bg-accent hover:border-accent hover:text-primary backdrop-blur-md"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-accent text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Icon name="phone" size={14} />
              </span>
              <span className="font-mono text-sm tracking-wide">{salesPhone.display}</span>
            </a>

            <ButtonLink
              href="/#search-widget"
              variant="accent"
              size="md"
              className="rounded-full px-6 py-2.5 text-xs font-extrabold shadow-card"
            >
              Request Flight Quote
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
