import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { formatPrice } from "@/lib/utils";
import type { Deal } from "@/lib/mock/content";

export function DealCard({ deal }: { deal: Deal }) {
  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-raised hover:border-accent/60">
      {/* Top Header Row */}
      <div>
        <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-3">
          <div className="flex items-center gap-1.5 font-mono text-xs font-black text-primary bg-surface-muted px-3 py-1 rounded-lg border border-border">
            <Icon name="plane" size={12} className="text-secondary" />
            <span>{deal.routeLabel}</span>
          </div>

          <Badge tone="accent" className="bg-accent/15 text-slate-900 border border-accent/30 font-extrabold text-[11px]">
            {deal.tag}
          </Badge>
        </div>

        {/* Deal Title & Route */}
        <div className="mt-4">
          <h3 className="text-lg font-extrabold text-primary tracking-tight group-hover:text-secondary transition-colors">
            {deal.title}
          </h3>
          <span className="text-[11px] font-semibold text-muted flex items-center gap-1 mt-1">
            <Icon name="clock" size={12} className="text-primary/70" />
            <span>{deal.travelWindow}</span>
          </span>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted line-clamp-2">
          {deal.description}
        </p>
      </div>

      {/* Pricing & CTA Section */}
      <div className="mt-6 border-t border-border/80 pt-4 space-y-3">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-muted tracking-wider block">Indicative Return Fare</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-2xl font-black text-primary font-mono tracking-tight">
                {formatPrice(deal.indicativeFare, deal.currency)}
              </span>
              <span className="text-xs text-muted font-medium">USD</span>
            </div>
          </div>

          <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
            Verified Low Fare
          </span>
        </div>

        <Link
          href={`/flights/${deal.routeSlug}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-secondary transition-all group-hover:gap-2.5"
        >
          <span>Explore Flight Deal</span>
          <Icon name="arrowRight" size={13} />
        </Link>
      </div>
    </article>
  );
}
