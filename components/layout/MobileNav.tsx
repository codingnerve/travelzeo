"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import { primaryNav, salesPhone } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();

  // Prevent the page behind the panel from scrolling while it is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const panel = (
    <div
      id={panelId}
      className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-border bg-surface px-4 py-6 lg:hidden"
    >
      <nav aria-label="Main">
        <ul className="space-y-1">
          {primaryNav.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                className="flex items-center justify-between rounded-field px-3 py-3 text-base font-semibold text-primary aria-[current=page]:bg-primary-soft"
              >
                {link.label}
                <Icon name="chevronRight" size={18} className="text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6 border-t border-border pt-6">
        <a
          href={salesPhone.href}
          onClick={() => setOpen(false)}
          className="flex w-full items-center justify-center gap-3 rounded-card bg-accent px-4 py-3.5 text-base font-extrabold text-primary shadow-card transition-colors hover:bg-accent-hover"
        >
          <Icon name="phone" size={20} />
          <span>Call to book: {salesPhone.display}</span>
        </a>
      </div>
    </div>
  );

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex size-10 items-center justify-center rounded-field border border-border text-primary"
      >
        <Icon name={open ? "close" : "menu"} size={22} />
      </button>

      {/*
        Portalled to <body> on purpose. The header uses backdrop-blur, and a
        backdrop-filtered ancestor becomes the containing block for fixed-position
        descendants - which would size this panel to the header, not the viewport.

        Safe without a mounted guard: `open` only turns true from a click, which
        is always after hydration, so document.body exists by then.
      */}
      {open ? createPortal(panel, document.body) : null}
    </div>
  );
}
