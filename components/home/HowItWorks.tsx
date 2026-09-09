import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { howItWorks } from "@/lib/mock/content";

export function HowItWorks() {
  return (
    <section className="bg-primary py-14 text-white sm:py-16">
      <Container>
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-accent">
            How it works
          </p>
          <h2 className="text-2xl leading-tight text-white sm:text-3xl">
            Four steps from search to a confirmed booking
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/80">
            Travelzeo takes booking requests. You will not be asked to pay on this
            website &mdash; our team contacts you to confirm availability, the final
            fare and how to complete the booking.
          </p>
        </div>

        <ol className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step, index) => (
            <li key={step.title} className="relative rounded-card bg-white/5 p-5">
              <span className="flex size-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-primary">
                {index + 1}
              </span>
              <h3 className="mt-4 text-base text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-8 inline-flex items-start gap-2 rounded-field bg-white/10 px-4 py-3 text-sm text-white/85">
          <Icon name="info" size={16} className="mt-0.5 shrink-0" />
          Submitting the form creates a booking request. Your ticket is only
          confirmed once our team has completed the booking with you.
        </p>
      </Container>
    </section>
  );
}
