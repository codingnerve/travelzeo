import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import type { Destination } from "@/lib/mock/destinations";

export function DestinationCard({ destination }: { destination: Destination }) {
  const imageSrc = destination.image.src || "/images/destinations/cancun.jpg";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-raised">
      {/* Visual Photography Header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
        <Image
          src={imageSrc}
          alt={destination.image.alt}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Soft Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-black/20" />
        
        {/* Top Badges: Airport Code + Star Rating */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5 rounded-full bg-primary/85 backdrop-blur-md px-3 py-1 text-xs font-black text-white shadow-md border border-white/20">
            <Icon name="mapPin" size={12} className="text-accent" />
            <span>{destination.airportCode}</span>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-accent/95 backdrop-blur-md px-2.5 py-1 text-xs font-black text-slate-950 shadow-md">
            <Icon name="star" size={12} className="fill-slate-950" />
            <span>{destination.rating}</span>
          </div>
        </div>

        {/* Floating City & Country Title overlay on bottom of image */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <div className="flex items-baseline justify-between">
            <h3 className="text-xl font-extrabold tracking-tight drop-shadow-md group-hover:text-accent transition-colors">
              {destination.city}
            </h3>
            <span className="text-xs font-bold font-mono text-accent bg-black/50 px-2 py-0.5 rounded-md border border-accent/30 backdrop-blur-xs">
              {destination.duration.split("|")[0].trim()}
            </span>
          </div>
          <p className="text-xs font-medium text-blue-100/90 flex items-center gap-1 mt-0.5">
            <Icon name="mapPin" size={11} className="text-blue-200" />
            <span>{destination.country}</span>
          </p>
        </div>
      </div>

      {/* Card Content & Checklist Highlights */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <p className="text-xs leading-relaxed text-muted font-medium line-clamp-2">
          {destination.summary}
        </p>

        {/* Key Highlights Tags */}
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-bold text-muted tracking-wider block">Top Attractions</span>
          <div className="flex flex-wrap gap-1.5">
            {destination.highlights.map((h) => (
              <span
                key={h}
                className="rounded-lg bg-surface-muted px-2.5 py-1 text-[11px] font-bold text-primary border border-border/60 hover:bg-primary-soft/40 transition-colors"
              >
                {h}
              </span>
            ))}
          </div>
        </div>

        {/* Quick Checklist Sample */}
        {destination.checklistPoints && destination.checklistPoints.length > 0 && (
          <div className="pt-2 border-t border-border/50 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
              <Icon name="check" size={12} className="text-emerald-500 shrink-0" />
              <span className="truncate">{destination.checklistPoints[0]}</span>
            </div>
            {destination.checklistPoints[1] && (
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
                <Icon name="check" size={12} className="text-emerald-500 shrink-0" />
                <span className="truncate">{destination.checklistPoints[1]}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="bg-surface-muted/80 px-5 py-3.5 border-t border-border flex items-center justify-between">
        <div>
          <span className="text-[10px] text-muted block font-bold uppercase tracking-wider">Flight Hub</span>
          <span className="text-xs font-black text-primary font-mono">
            Direct & Connecting
          </span>
        </div>

        <Link
          href={`/destinations/${destination.slug}`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm hover:bg-secondary transition-all hover:gap-2"
        >
          <span>Explore Guide</span>
          <Icon name="arrowRight" size={13} />
        </Link>
      </div>
    </article>
  );
}
