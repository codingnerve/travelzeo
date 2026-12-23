import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { FlightSearch } from "@/components/flights/FlightSearch";
import { Icon, type IconName } from "@/components/ui/Icon";

const assurances: { icon: IconName; label: string }[] = [
  { icon: "options", label: "Compare timings, stops and duration" },
  { icon: "request", label: "Send a booking request in a few steps" },
  { icon: "support", label: "A Travelzeo representative confirms the details" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Real Airplane Background Image with Overlay Gradient */}
      <div className="absolute inset-x-0 top-0 h-[26rem] sm:h-[24rem] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/routes/los-angeles-mexico-city.webp"
          alt="Airplane flying above clouds"
          fill
          priority
          className="object-cover object-center brightness-[0.35] contrast-[1.1]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#072436]/90 via-[#0b3a53]/80 to-[#072436]/90 backdrop-blur-[1px]" />
      </div>

      <Container className="relative pb-4 pt-10 sm:pt-12">
        <div className="max-w-2xl text-white">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 border border-accent/40 px-3.5 py-1 text-xs font-extrabold text-accent mb-3 backdrop-blur-md">
            <Icon name="plane" size={14} className="-rotate-45" />
            <span>FLIGHT SEARCH & VERIFIED FARES</span>
          </div>

          <h1 className="text-3xl leading-tight text-white font-extrabold sm:text-4xl lg:text-[2.75rem] tracking-tight">
            Find Your Flight. <span className="text-accent">Start Your Journey.</span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-blue-100/90 sm:text-lg">
            vinay Search and compare non-stop flight options for your next trip across US and Mexico.
          </p>
        </div>

        <FlightSearch className="mt-8" />

        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {assurances.map((item) => (
            <li key={item.label} className="flex items-start gap-2.5 text-sm text-muted">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary">
                <Icon name={item.icon} size={14} />
              </span>
              {item.label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

