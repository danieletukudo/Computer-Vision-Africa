import { ArrowRight } from "lucide-react";
import { SpinningMoon } from "@/components/SpinningMoon";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-black text-white">
      <div className="grid w-full items-center gap-10 px-6 py-12 md:px-12 lg:grid-cols-12 lg:px-14">
        {/* Left Column: SpaceX-inspired bold uppercase editorial typography */}
        <div className="z-10 lg:col-span-6">
          <h1 className="font-display text-4xl font-bold uppercase leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Building Africa&apos;s next-gen of AI startups and talent.
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
            Computer Vision Africa was founded with the aim to raise startups
            and talent that are deeply rooted in Africa&apos;s AI needs to
            support the development of advanced solutions for the continent.
          </p>

          <p className="mt-4 text-sm font-semibold tracking-wide text-white sm:text-base">
            Be part of something impactful
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#mission"
              className="group inline-flex items-center gap-3 rounded-sm border border-white/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:border-white hover:bg-white hover:text-black"
            >
              <span>Explore</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="https://chat.whatsapp.com/BIOmpWqVgRyAe7JtoMmonG?mode=gi_t"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
            >
              Join Community
            </a>
          </div>
        </div>

        {/* Right Column: Real 3D WebGL Moon spinning infinitely 360° with zero blink */}
        <div className="relative order-first flex items-center justify-center lg:order-none lg:col-span-6 lg:justify-end">
          <SpinningMoon />
        </div>
      </div>
    </section>
  );
}
