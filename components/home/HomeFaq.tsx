import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { homeFaqs } from "@/lib/mock/content";

export function HomeFaq() {
  return (
    <section className="bg-surface py-14 sm:py-16">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Questions about booking with Travelzeo"
              description="A quick guide to how searching, requesting and confirming a booking works."
            />
            <Link
              href="/faq"
              className="mt-5 inline-block text-sm font-semibold text-secondary hover:underline"
            >
              Read all questions
            </Link>
          </div>

          <Accordion items={homeFaqs} name="home-faq" />
        </div>
      </Container>
    </section>
  );
}
