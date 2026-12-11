import Image from "next/image";

const milestones = [
  { date: "July 2023", title: "Started in Lagos" },
  { date: "4 Months", title: "400+ Active Builders" },
  { date: "March 2024", title: "Computer Vision Africa" },
  { date: "Today", title: "3,000+ Members • 104 Countries" },
];

export function Story() {
  return (
    <section
      id="story"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-white/10 bg-black px-6 py-20 text-white md:px-14 lg:px-20"
    >
      {/* Full-bleed Lagos twilight skyline */}
      <Image
        src="/story-bg.jpg"
        alt="Lagos Nigeria Skyline at Twilight"
        fill
        unoptimized
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/75" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left: Concise Story & Milestones */}
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
            Our Story
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-5xl">
            From a Lagos WhatsApp Group to a Global AI Movement.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
            Founded by Daniel Etukudo in July 2023 to replace isolation with
            community—now training 3,000+ builders across 104 countries to
            launch 100 African AI startups.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {milestones.map((m) => (
              <div
                key={m.date}
                className="rounded-xl border border-white/20 bg-black/55 p-4 backdrop-blur-md"
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  {m.date}
                </span>
                <div className="mt-1 font-display text-sm font-bold text-white">
                  {m.title}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Founder Belief Card */}
        <div className="lg:col-span-6 lg:flex lg:justify-end">
          <div className="w-full max-w-md rounded-2xl border border-white/20 bg-black/65 p-8 backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-400">
              Our Belief
            </p>
            <blockquote className="mt-4 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
              &ldquo;Don&apos;t chase money—pursue what money pursues:
              PROBLEMS.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Solve Africa&apos;s real problems with AI, build enduring
              startups, and value will follow naturally.
            </p>
            <div className="mt-6 border-t border-white/15 pt-4">
              <div className="font-display text-sm font-bold text-white">
                Daniel Etukudo
              </div>
              <div className="text-xs text-white/60">
                Founder, Computer Vision Africa
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
