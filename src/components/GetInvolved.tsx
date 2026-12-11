import Image from "next/image";
import { ArrowRight } from "lucide-react";

const fundingTracks = [
  {
    number: "01",
    title: "Government Sponsorships",
    description:
      "Partnering with public agencies to sponsor physical and online AI bootcamps across Africa.",
    active: true,
  },
  {
    number: "02",
    title: "Grants",
    description:
      "Research, education, and innovation grants to keep training 100% free for builders.",
    active: true,
  },
  {
    number: "03",
    title: "Donations",
    description:
      "Direct contributions supporting venues, equipment, and compute for cohorts.",
    active: false,
  },
  {
    number: "04",
    title: "Startup Reinvestment",
    description:
      "Reinvesting returns from CVA-launched startups to raise the next wave of founders.",
    active: false,
  },
];

export function GetInvolved() {
  return (
    <section
      id="get-involved"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-white/10 bg-black px-6 py-16 text-white md:px-14 lg:px-20"
    >
      {/* Full-bleed robotis-k0 background image kept sharp */}
      <Image
        src="/fuel-mission.webp"
        alt="Fuel the Mission — Computer Vision Africa"
        fill
        unoptimized
        className="object-cover object-center"
      />
      {/* Left-side gradient so the right side of the photo stays clear and left text pops */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />

      {/* Left-Corner Compact Vertical Timeline */}
      <div className="relative z-10 flex w-full justify-start">
        <div className="w-full max-w-md text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
            Fuel the Mission
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            How Do We Plan to Fund This?
          </h2>

          {/* Vertical Timeline */}
          <ol className="mt-6 space-y-4 border-l border-white/25 pl-5">
            {fundingTracks.map((track) => (
              <li key={track.number} className="relative">
                <span
                  className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border ${
                    track.active
                      ? "border-white bg-white"
                      : "border-white/50 bg-black"
                  }`}
                />
                <div className="flex items-baseline gap-2.5">
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${
                      track.active ? "text-white" : "text-white/55"
                    }`}
                  >
                    {track.number}
                  </span>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white sm:text-base">
                    {track.title}
                  </h3>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-[13px]">
                  {track.description}
                </p>
              </li>
            ))}
          </ol>

          {/* Get in Touch Button -> Scrolls to Get in Touch section */}
          <div className="mt-8">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full border border-white/40 bg-black/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white hover:text-black"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
