import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Mission() {
  return (
    <section
      id="mission"
      className="relative flex min-h-screen w-full items-start overflow-hidden bg-black text-white"
    >
      {/* Full-bleed African hackathon background photograph, kept sharp */}
      <Image
        src="/mission-hackathon.jpg"
        alt="African AI and computer vision builders collaborating at a hackathon"
        fill
        unoptimized
        className="object-cover object-center"
      />
      {/* Subtle right-side gradient so pure white text reads cleanly */}
      <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/25 to-transparent" />

      {/* SpaceX-style upper-right text block */}
      <div className="relative z-10 flex w-full justify-end px-6 pt-20 md:px-14 md:pt-28 lg:px-20 lg:pt-32">
        <div className="w-full max-w-[500px] text-left">
          <h2 className="font-display text-3xl font-bold uppercase leading-[1.08] tracking-[0.02em] text-white sm:text-4xl lg:text-[42px]">
            From Learning to
            <br />
            <span className="whitespace-nowrap">Launching Startups</span>
          </h2>

          <p className="mt-4 text-sm leading-[1.65] text-white/90 sm:text-base">
            We share AI and Computer Vision knowledge, raise African AI
            startups, and empower the next generation of innovators building
            solutions across healthcare, agriculture, security, and
            infrastructure.
          </p>

          <div className="mt-6">
            <a
              href="#plans"
              className="group inline-flex items-center gap-3 rounded-[2px] border border-white/25 bg-black/45 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-all hover:border-white hover:bg-white hover:text-black"
            >
              <span>Learn More</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
