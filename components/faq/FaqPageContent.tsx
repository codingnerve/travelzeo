"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Button, ButtonLink } from "@/components/ui/Button";
import { categorizedFaqs } from "@/lib/mock/content";

export function FaqPageContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", title: "All Questions" },
    ...categorizedFaqs.map((cat) => ({ id: cat.id, title: cat.title })),
  ];

  // Filter logic
  const filteredCategories = categorizedFaqs
    .map((category) => {
      if (selectedCategory !== "all" && category.id !== selectedCategory) {
        return null;
      }

      const matchingFaqs = category.faqs.filter((faq) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          faq.question.toLowerCase().includes(q) ||
          faq.answer.toLowerCase().includes(q)
        );
      });

      if (matchingFaqs.length === 0) return null;

      return {
        ...category,
        faqs: matchingFaqs,
      };
    })
    .filter(Boolean) as typeof categorizedFaqs;

  const totalResults = filteredCategories.reduce(
    (acc, cat) => acc + cat.faqs.length,
    0
  );

  return (
    <div className="py-10 space-y-16">
      {/* Hero Section */}
      <section>
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="brand" className="mb-4">
              Knowledge Base & FAQ
            </Badge>
            <h1 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Find fast answers to common questions about booking requests, fares, cancellations, baggage rules, and representative verification.
            </p>

            {/* Live Search Input */}
            <div className="mt-8 mx-auto max-w-xl">
              <div className="relative flex items-center">
                <Icon
                  name="search"
                  size={20}
                  className="absolute left-4 text-muted pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search questions (e.g., refund, baggage, payment, ticket)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-13 w-full rounded-full border border-border bg-surface pl-12 pr-4 text-sm font-semibold text-text shadow-raised outline-none focus:border-secondary transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 text-xs font-bold text-muted hover:text-primary"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Category Pills & Accordion Lists */}
      <section>
        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-primary">Help Topics</h2>
              <p className="mt-1 text-sm text-muted">
                Showing {totalResults} question{totalResults === 1 ? "" : "s"}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    selectedCategory === cat.id
                      ? "bg-primary text-white shadow-card"
                      : "bg-surface text-muted hover:bg-primary-soft hover:text-primary border border-border"
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            {filteredCategories.map((category) => (
              <div key={category.id} className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-6 w-1 rounded-full bg-secondary" />
                  <h3 className="text-xl font-bold text-primary">{category.title}</h3>
                </div>

                <div className="divide-y divide-border rounded-card border border-border bg-surface shadow-card">
                  {category.faqs.map((faq) => (
                    <details key={faq.question} className="group px-6">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-semibold text-primary [&::-webkit-details-marker]:hidden">
                        {faq.question}
                        <Icon
                          name="chevronDown"
                          className="shrink-0 text-muted transition-transform duration-200 group-open:-rotate-180"
                        />
                      </summary>
                      <p className="pb-5 pr-8 text-sm leading-relaxed text-muted">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ))}

            {totalResults === 0 && (
              <div className="rounded-card border border-border bg-surface p-12 text-center">
                <Icon name="helpCircle" size={36} className="mx-auto text-muted mb-3" />
                <h3 className="text-lg font-bold text-primary">No questions found</h3>
                <p className="mt-1 text-sm text-muted max-w-md mx-auto">
                  We couldn&apos;t find any answer matching &quot;{searchQuery}&quot;. Feel free to contact our customer support team directly.
                </p>
                <Button
                  variant="primary"
                  size="md"
                  className="mt-6"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                >
                  Reset FAQ Filter
                </Button>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Still Have Questions CTA */}
      <section className="bg-surface-muted py-12 border-y border-border">
        <Container>
          <div className="mx-auto max-w-2xl rounded-card border border-border bg-surface p-8 text-center shadow-card">
            <div className="flex size-12 mx-auto items-center justify-center rounded-full bg-primary-soft text-primary mb-4">
              <Icon name="support" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-primary">Still Have Questions?</h3>
            <p className="mt-2 text-sm text-muted">
              Can&apos;t find the answer you&apos;re looking for? Contact our Travelzeo customer care team and we&apos;ll get back to you with personalized assistance.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              {/* Links, not buttons: these navigate, so they should prefetch
                  and stay openable in a new tab. */}
              <ButtonLink href="/support" variant="accent" size="md">
                Contact Support Team
              </ButtonLink>
              <ButtonLink href="/flights" variant="outline" size="md">
                Start Flight Search
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
