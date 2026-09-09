import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { businessAddress, contactEmail, contactEmailHref, salesPhone, siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-0 border-t border-white/10 bg-[#072436] text-white">
      <Container className="pt-14 pb-8">
        {/* Main 4-Column Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Column 1: Brand & Payment Accepted */}
          <div className="space-y-6">
            <Logo variant="light" />
            <p className="text-xs leading-relaxed text-blue-100/75">
              At Travelzeo we make travel more fulfilling and enthralling for one and all.
              With your plans and a mix of our love, we cater to all details needed to make every travel story perfect.
            </p>

            {/* Payment Accepted Section */}
            <div className="pt-2">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  PAYMENT ACCEPTED
                </h3>
                <span className="h-[2px] w-8 bg-accent/80 rounded-full shrink-0" />
              </div>
              
              <div className="flex flex-wrap gap-2 items-center">
                {/* Discover */}
                <div className="flex h-7 px-2.5 items-center justify-center rounded bg-white text-[#0b3a53] text-[10px] font-black tracking-tight shadow-sm border border-white/20">
                  <span className="text-[#f58220]">DISCOVER</span>
                </div>
                {/* MasterCard */}
                <div className="flex h-7 px-2.5 items-center justify-center rounded bg-[#1e293b] text-white text-[10px] font-extrabold tracking-tight shadow-sm border border-white/10 gap-1">
                  <span className="flex -space-x-1.5 items-center">
                    <span className="size-3.5 rounded-full bg-[#eb001b] inline-block opacity-90" />
                    <span className="size-3.5 rounded-full bg-[#f79e1b] inline-block opacity-90" />
                  </span>
                  <span className="text-[9px] font-bold">mastercard</span>
                </div>
                {/* VISA */}
                <div className="flex h-7 px-2.5 items-center justify-center rounded bg-[#1a1f71] text-white text-[11px] font-black italic tracking-widest shadow-sm border border-white/20">
                  VISA
                </div>
                {/* AMEX */}
                <div className="flex h-7 px-2.5 items-center justify-center rounded bg-[#006fcf] text-white text-[10px] font-extrabold tracking-tighter shadow-sm border border-white/20">
                  EXPRESS
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                QUICK LINKS
              </h3>
              <span className="h-[2px] w-10 bg-accent/80 rounded-full shrink-0" />
            </div>

            <ul className="space-y-2.5 text-xs text-blue-100/80">
              <li>
                <Link href="/" className="inline-flex items-center gap-2 hover:text-accent transition-colors group">
                  <span className="text-accent text-[10px] transition-transform group-hover:translate-x-0.5">•</span>
                  <span>Home Page</span>
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="inline-flex items-center gap-2 hover:text-accent transition-colors group">
                  <span className="text-accent text-[10px] transition-transform group-hover:translate-x-0.5">•</span>
                  <span>Featured Destinations</span>
                </Link>
              </li>
              <li>
                <Link href="/deals" className="inline-flex items-center gap-2 hover:text-accent transition-colors group">
                  <span className="text-accent text-[10px] transition-transform group-hover:translate-x-0.5">•</span>
                  <span>Exclusive Deals</span>
                </Link>
              </li>
              <li>
                <Link href="/airlines" className="inline-flex items-center gap-2 hover:text-accent transition-colors group">
                  <span className="text-accent text-[10px] transition-transform group-hover:translate-x-0.5">•</span>
                  <span>Partner Airlines</span>
                </Link>
              </li>
              <li>
                <Link href="/support" className="inline-flex items-center gap-2 hover:text-accent transition-colors group">
                  <span className="text-accent text-[10px] transition-transform group-hover:translate-x-0.5">•</span>
                  <span>Customer Support</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Policies */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                LEGAL
              </h3>
              <span className="h-[2px] w-10 bg-accent/80 rounded-full shrink-0" />
            </div>

            <ul className="space-y-2.5 text-xs text-blue-100/80">
              <li>
                <Link href="/terms-and-conditions" className="inline-flex items-center gap-2 hover:text-accent transition-colors group">
                  <span className="text-accent text-[10px] transition-transform group-hover:translate-x-0.5">•</span>
                  <span>Terms & Conditions</span>
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="inline-flex items-center gap-2 hover:text-accent transition-colors group">
                  <span className="text-accent text-[10px] transition-transform group-hover:translate-x-0.5">•</span>
                  <span>Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/cancellation-policy" className="inline-flex items-center gap-2 hover:text-accent transition-colors group">
                  <span className="text-accent text-[10px] transition-transform group-hover:translate-x-0.5">•</span>
                  <span>Cancellation & Refund</span>
                </Link>
              </li>
              <li>
                <Link href="/faq" className="inline-flex items-center gap-2 hover:text-accent transition-colors group">
                  <span className="text-accent text-[10px] transition-transform group-hover:translate-x-0.5">•</span>
                  <span>Frequently Asked Questions</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                TRAVELZEO ASSISTANCE
              </h3>
              <span className="h-[2px] w-10 bg-accent/80 rounded-full shrink-0" />
            </div>

            <ul className="space-y-3.5 text-xs text-blue-100/80">
              <li className="flex items-start gap-3">
                <span className="flex size-7 items-center justify-center rounded-full bg-white/10 text-accent shrink-0 mt-0.5">
                  <Icon name="mapPin" size={14} />
                </span>
                <address className="not-italic leading-relaxed">
                  {businessAddress.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full bg-white/10 text-accent shrink-0">
                  <Icon name="mail" size={14} />
                </span>
                <a href={contactEmailHref} className="hover:text-accent transition-colors font-medium">
                  {contactEmail}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full bg-white/10 text-accent shrink-0">
                  <Icon name="phone" size={14} />
                </span>
                <a href={salesPhone.href} className="hover:text-accent transition-colors font-bold text-white tracking-wide">
                  {salesPhone.display}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Detailed Legal & Policy Paragraph Section */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-blue-200/60 leading-relaxed max-w-4xl mx-auto space-y-2">
          <p>
            <strong className="text-blue-100 font-bold">Travelzeo</strong> is a travel agency operating at {businessAddress.oneLine}. Our services include <strong className="text-white">flight, rail and car rental booking requests</strong>, handled by our team rather than an automated checkout.
          </p>
          <p>
            By using our services, you are agreeing to our <Link href="/terms-and-conditions" className="text-accent underline hover:text-white transition-colors">Terms & Conditions</Link>, <Link href="/privacy-policy" className="text-accent underline hover:text-white transition-colors">Privacy Policy</Link> and other legal policies. Do note that all transactions conducted through and by us are subject to our <strong className="text-white">service fees & post ticketing fees</strong>.
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 border-t border-white/10 pt-6 flex items-center justify-center text-xs text-blue-200/50">
          <p>
            &copy; {year} <strong className="text-blue-100 font-bold">{siteConfig.name}</strong>. All Rights Reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}


