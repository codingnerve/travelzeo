import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Container";
import { primaryNav, salesPhone } from "@/lib/site";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 shadow-sm backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-3 lg:gap-6">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {primaryNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-field px-3 py-2 text-sm font-semibold text-text transition-colors hover:bg-primary-soft hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 lg:gap-3">
            {/* Compact on small screens so it fits beside the logo and menu
                button; the full number appears from sm upwards. */}
            <a
              href={salesPhone.href}
              aria-label={`Call Travelzeo on ${salesPhone.display}`}
              className="flex h-10 items-center gap-2 rounded-full bg-accent px-3 text-primary shadow-card transition-colors hover:bg-accent-hover sm:px-4"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Icon name="phone" size={14} />
              </span>
              <span className="flex flex-col text-left leading-none">
                <span className="text-[0.625rem] font-extrabold uppercase tracking-[0.08em] text-primary/75 max-sm:hidden">
                  Call to book
                </span>
                <span className="text-sm font-black tracking-tight max-sm:hidden">
                  {salesPhone.display}
                </span>
                <span className="text-sm font-black tracking-tight sm:hidden">
                  Call
                </span>
              </span>
            </a>

            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  );
}
