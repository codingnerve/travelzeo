import { Icon } from "@/components/ui/Icon";
import { salesPhone } from "@/lib/site";

/**
 * Fixed click-to-call bar pinned to the bottom of the viewport on small screens,
 * where dialling is the fastest path to a booking. Hidden from lg upwards.
 *
 * The top-of-screen call action lives in the sticky Header, so it stays visible
 * on scroll without costing a second fixed bar's worth of vertical space.
 *
 * The copy deliberately avoids service claims ("24/7", "lowest fares") until
 * those are contractually true - see salesPhone in lib/site.ts.
 */
export function MobileCallBottom() {
  return (
    <aside
      aria-label="Call Travelzeo to book"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface shadow-panel lg:hidden"
    >
      {/* pb-safe keeps the bar clear of the iOS home indicator. */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a
          href={salesPhone.href}
          aria-label={`Call Travelzeo on ${salesPhone.display}`}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Icon name="phone" size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-muted">
              Speak to an agent
            </span>
            <span className="block truncate text-sm font-bold text-primary">
              {salesPhone.display}
            </span>
          </span>
        </a>

        <a
          href={salesPhone.href}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-field bg-accent px-5 text-sm font-bold text-primary transition-colors hover:bg-accent-hover"
        >
          <Icon name="phone" size={16} />
          Call now
        </a>
      </div>
    </aside>
  );
}
