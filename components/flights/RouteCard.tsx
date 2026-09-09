import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { formatPrice } from "@/lib/utils";
import type { PopularRoute } from "@/lib/mock/routes";

export function RouteCard({ route }: { route: PopularRoute }) {
  return (
    <Link
      href={`/flights/${route.slug}`}
      className="group flex w-full flex-col justify-between overflow-hidden rounded-card border border-border bg-surface shadow-card transition-all hover:border-secondary"
    >
      <Media
        image={route.image}
        label={`${route.from.city} to ${route.to.city}`}
        className="aspect-[16/9] w-full"
      />
      
      <div className="p-5 flex flex-col justify-between flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-base font-bold text-primary">
              {route.from.city}{" "}
              <span aria-hidden="true" className="text-muted">
                &rarr;
              </span>{" "}
              <span className="sr-only">to</span>
              {route.to.city}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              {route.from.code} &middot; {route.to.code}
            </p>
          </div>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary transition-transform group-hover:translate-x-0.5">
            <Icon name="arrowRight" size={16} />
          </span>
        </div>

        <dl className="mt-5 flex items-end justify-between gap-4 border-t border-border pt-4">
          <div>
            <dt className="text-xs text-muted">
              {route.nonStopAvailable ? "Non-stop" : "With stops"}
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-text">
              {route.typicalDuration}
            </dd>
          </div>
          <div className="text-right">
            <dt className="text-xs text-muted font-medium">Starting up to</dt>
            <dd className="mt-0.5 text-base font-bold text-primary">
              {formatPrice(route.indicativeFare, route.currency)}
            </dd>
          </div>
        </dl>
      </div>
    </Link>
  );
}
