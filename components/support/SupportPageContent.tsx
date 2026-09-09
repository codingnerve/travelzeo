"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { businessAddress, contactEmail, contactEmailHref, salesPhone } from "@/lib/site";

const categories = [
  "Booking Request Inquiry",
  "Flight Date / Name Change",
  "Cancellation & Refund",
  "Baggage & Seat Selection",
  "Payment & Receipt Inquiry",
  "Other Question",
];

const faqSnippets = [
  {
    q: "How do I check the status of my booking request?",
    a: "Every booking request receives a unique reference number (e.g. TZ-REQ-XXXXX). A Travelzeo specialist reviews your details and emails/calls you within 2-4 hours."
  },
  {
    q: "Can I change or cancel my flight request before confirmation?",
    a: "Yes. Requesting a flight quote creates a booking inquiry without online charge. You can modify or cancel your inquiry at any time prior to ticket issuance."
  },
  {
    q: "How do offline phone rates work?",
    a: `Our agents have access to unlisted consolidator rates for US & Mexico routes. Call ${salesPhone.display} to check exclusive phone-only flight discounts.`
  }
];

export function SupportPageContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bookingRef: "",
    category: categories[0],
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketRef, setTicketRef] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const generatedRef = `TZ-SUP-${Math.floor(100000 + Math.random() * 900000)}`;
      setTicketRef(generatedRef);
    }, 800);
  }

  function handleReset() {
    setFormData({
      name: "",
      email: "",
      phone: "",
      bookingRef: "",
      category: categories[0],
      message: "",
    });
    setTicketRef(null);
  }

  return (
    <div className="py-6 space-y-16">
      
      {/* 1. Full-Width Stretched Hero Banner */}
      <section className="relative overflow-hidden w-full bg-gradient-to-r from-[#072436] via-[#0b3a53] to-[#08283c] py-12 sm:py-16 text-white shadow-xl border-b border-primary-hover">
        {/* Ambient Glows */}
        <div className="absolute -top-16 -right-16 size-72 rounded-full bg-accent/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 size-72 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-3.5 py-1 text-xs font-black text-accent border border-accent/30 shadow-xs backdrop-blur-md">
              <Icon name="support" size={14} className="text-accent" />
              <span>TRAVELZEO HELP & CUSTOMER CARE</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              How Can We Assist Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-accent to-amber-200">Journey Today?</span>
            </h1>

            <p className="text-xs sm:text-sm text-blue-100/90 font-medium max-w-xl mx-auto leading-relaxed">
              Get assistance with flight booking requests, itinerary updates, baggage policies, and fare inquiries from our dedicated agent team.
            </p>

            {/* Quick Hotline Call Badge */}
            <div className="pt-2">
              <a
                href={salesPhone.href}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950/70 border border-white/20 px-4 py-2 text-xs font-extrabold text-white hover:border-accent hover:text-accent transition-all backdrop-blur-md"
              >
                <span className="flex size-5 items-center justify-center rounded-full bg-accent text-slate-950 shrink-0">
                  <Icon name="phone" size={12} />
                </span>
                <span>24/7 Priority Hotline: {salesPhone.display}</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Quick Category Assistance Cards Grid */}
      <section>
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-card flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
              <div>
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                  <Icon name="request" size={22} />
                </div>
                <h3 className="text-base font-extrabold text-primary">Booking Requests</h3>
                <p className="mt-1.5 text-xs text-muted leading-relaxed">
                  Questions regarding pending flight requests, itinerary updates, or fare status.
                </p>
              </div>
              <a href="#contact-form" className="mt-4 text-xs font-extrabold text-secondary flex items-center gap-1 hover:gap-1.5 transition-all">
                <span>Submit Inquiry</span>
                <Icon name="arrowRight" size={13} />
              </a>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-card flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
              <div>
                <div className="flex size-12 items-center justify-center rounded-xl bg-secondary-soft text-secondary mb-4">
                  <Icon name="swap" size={22} />
                </div>
                <h3 className="text-base font-extrabold text-primary">Changes & Refunds</h3>
                <p className="mt-1.5 text-xs text-muted leading-relaxed">
                  Modify travel dates, update passenger names, or inquire about cancellation rules.
                </p>
              </div>
              <a href="#contact-form" className="mt-4 text-xs font-extrabold text-secondary flex items-center gap-1 hover:gap-1.5 transition-all">
                <span>Submit Request</span>
                <Icon name="arrowRight" size={13} />
              </a>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-card flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
              <div>
                <div className="flex size-12 items-center justify-center rounded-xl bg-accent/20 text-slate-900 mb-4 font-black">
                  <Icon name="seat" size={22} />
                </div>
                <h3 className="text-base font-extrabold text-primary">Baggage & Seats</h3>
                <p className="mt-1.5 text-xs text-muted leading-relaxed">
                  Add checked bags, select preferred window/aisle seats, or request special meals.
                </p>
              </div>
              <a href="#contact-form" className="mt-4 text-xs font-extrabold text-secondary flex items-center gap-1 hover:gap-1.5 transition-all">
                <span>Ask Agent</span>
                <Icon name="arrowRight" size={13} />
              </a>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-card flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
              <div>
                <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 mb-4">
                  <Icon name="helpCircle" size={22} />
                </div>
                <h3 className="text-base font-extrabold text-primary">General FAQ</h3>
                <p className="mt-1.5 text-xs text-muted leading-relaxed">
                  Browse quick answers regarding booking procedures, payments, and airline policies.
                </p>
              </div>
              <Link href="/faq" className="mt-4 text-xs font-extrabold text-secondary flex items-center gap-1 hover:gap-1.5 transition-all">
                <span>View Knowledge Base</span>
                <Icon name="arrowRight" size={13} />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Main Support Form & Contact Info Sidebar */}
      <section id="contact-form" className="scroll-mt-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            
            {/* Contact Form */}
            <div className="lg:col-span-8 rounded-3xl border border-border bg-surface p-6 sm:p-10 shadow-card">
              <div className="border-b border-border pb-4 mb-6">
                <Badge tone="brand" className="mb-2 px-3 py-0.5 text-[11px] font-bold">CONTACT SUPPORT DESK</Badge>
                <h2 className="text-2xl font-extrabold text-primary">Send Us a Message</h2>
                <p className="mt-1 text-xs text-muted">
                  Complete the form below. A Travelzeo specialist will respond within 2-4 business hours.
                </p>
              </div>

              {ticketRef ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8 text-center space-y-4">
                  <div className="flex size-14 mx-auto items-center justify-center rounded-full bg-emerald-600 text-white shadow-md">
                    <Icon name="check" size={28} />
                  </div>
                  <h3 className="text-xl font-black text-primary">Inquiry Submitted Successfully!</h3>
                  <p className="text-xs text-slate-700">
                    Your support ticket reference number is:
                  </p>
                  <div className="inline-block rounded-xl bg-surface px-5 py-2.5 text-lg font-black text-primary border border-border shadow-xs font-mono">
                    {ticketRef}
                  </div>
                  <p className="text-xs text-muted max-w-md mx-auto leading-relaxed">
                    We have sent a copy of this confirmation to <strong className="text-primary">{formData.email}</strong>. Our team will review your request shortly.
                  </p>
                  <Button variant="outline" size="md" className="mt-4 rounded-xl font-extrabold text-xs" onClick={handleReset}>
                    Submit Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="h-12 w-full rounded-xl border border-border bg-surface-muted px-4 text-xs font-semibold text-primary outline-none focus:border-secondary focus:bg-surface transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-12 w-full rounded-xl border border-border bg-surface-muted px-4 text-xs font-semibold text-primary outline-none focus:border-secondary focus:bg-surface transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        placeholder={salesPhone.display}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="h-12 w-full rounded-xl border border-border bg-surface-muted px-4 text-xs font-semibold text-primary outline-none focus:border-secondary focus:bg-surface transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                        Booking Ref (If Applicable)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. TZ-REQ-12345"
                        value={formData.bookingRef}
                        onChange={(e) => setFormData({ ...formData, bookingRef: e.target.value })}
                        className="h-12 w-full rounded-xl border border-border bg-surface-muted px-4 text-xs font-semibold text-primary outline-none focus:border-secondary focus:bg-surface transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                      Inquiry Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="h-12 w-full rounded-xl border border-border bg-surface-muted px-4 text-xs font-bold text-primary outline-none focus:border-secondary focus:bg-surface transition-all"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                      Message / Details *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Please describe your question, flight itinerary details, or preferred dates..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl border border-border bg-surface-muted p-4 text-xs font-semibold text-primary outline-none focus:border-secondary focus:bg-surface transition-all"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto rounded-xl font-extrabold text-xs py-3.5 px-8 shadow-md"
                  >
                    {isSubmitting ? "Submitting Inquiry..." : "Send Message to Support"}
                  </Button>
                </form>
              )}
            </div>

            {/* Support Info Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Phone CTA Card */}
              <div className="rounded-3xl border border-accent/40 bg-gradient-to-br from-[#0b3a53] to-[#072436] p-6 text-white shadow-xl space-y-4">
                <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-slate-950 shadow-md">
                  <Icon name="phone" size={22} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-accent tracking-wider block">Toll-Free Phone Booking</span>
                  <h3 className="text-xl font-extrabold text-white mt-0.5">Need Immediate Support?</h3>
                  <p className="text-xs text-blue-100/90 mt-1 leading-relaxed">
                    Speak directly with a live travel agent for urgent changes, phone rates, or booking assistance.
                  </p>
                </div>

                <a
                  href={salesPhone.href}
                  className="block text-center rounded-xl bg-accent py-3 text-xs font-black text-slate-950 shadow-md hover:bg-amber-400 transition-colors"
                >
                  Call {salesPhone.display}
                </a>
                <span className="text-[11px] text-blue-200/70 block text-center font-medium">
                  Available 24/7 • Toll-Free
                </span>
              </div>

              {/* Contact Info Card */}
              <div className="rounded-3xl border border-border bg-surface p-6 shadow-card space-y-4">
                <h3 className="text-base font-extrabold text-primary border-b border-border pb-3">Contact Channels</h3>
                
                <ul className="space-y-4 text-xs">
                  <li className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary mt-0.5">
                      <Icon name="mail" size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase text-muted">Email Support</span>
                      <a href={contactEmailHref} className="font-extrabold text-primary hover:text-secondary transition-colors">{contactEmail}</a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-warning mt-0.5">
                      <Icon name="mapPin" size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase text-muted">Registered Address</span>
                      <address className="not-italic font-extrabold text-primary">
                        {businessAddress.lines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary mt-0.5">
                      <Icon name="clock" size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase text-muted">Support Hours</span>
                      <span className="font-extrabold text-primary">Mon - Sat: 9:00 AM - 8:00 PM UTC</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 mt-0.5">
                      <Icon name="shield" size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase text-muted">Response Turnaround</span>
                      <span className="font-extrabold text-primary">2 - 4 Hours Average</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Urgent Ticket Notice */}
              <div className="rounded-3xl border border-border bg-surface-muted p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold text-primary">
                  <Icon name="info" size={16} className="text-secondary shrink-0" />
                  <span>Departing in the next 24 hours?</span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  Include your booking reference and &quot;URGENT&quot; in your message subject line for priority queue processing.
                </p>
              </div>

            </div>
          </div>
        </Container>
      </section>

      {/* 4. Quick FAQ Snippets Section */}
      <section className="bg-surface-muted py-12 border-t border-border">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-2xl font-extrabold text-primary">Frequently Asked Questions</h2>
            <p className="text-xs text-muted mt-1">Quick answers to popular support inquiries</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {faqSnippets.map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-border bg-surface p-6 shadow-sm space-y-2">
                <h3 className="font-extrabold text-primary text-xs leading-snug">{item.q}</h3>
                <p className="text-xs text-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 rounded-xl bg-surface border border-border px-5 py-2.5 text-xs font-extrabold text-primary hover:bg-primary hover:text-white transition-all shadow-xs"
            >
              <span>Explore Full Knowledge Base</span>
              <Icon name="arrowRight" size={13} />
            </Link>
          </div>
        </Container>
      </section>

    </div>
  );
}
