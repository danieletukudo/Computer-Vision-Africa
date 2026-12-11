import Image from "next/image";

const plans = [
  {
    tag: "Plan 1",
    title: "Host BootCamps",
    description: "Host bootcamps and train people.",
    active: true,
  },
  {
    tag: "Plan 2",
    title: "Raise People",
    description: "Train people to equip them with AI skills.",
    active: true,
  },
  {
    tag: "Plan 3",
    title: "Build Real Solution",
    description:
      "Everyone trained will get to build real solutions to solve African problems.",
    active: true,
  },
  {
    tag: "Plan 4",
    title: "Get Investors",
    description:
      "Talk to investors or incubators who would help us fund our startup ideas built during the bootcamp.",
    active: false,
  },
  {
    tag: "Plan 5",
    title: "Launch",
    description: "Launch startups.",
    active: false,
  },
  {
    tag: "Forward",
    title: "Raise More People",
    description:
      "Get the funds generated from the startups to raise more people and extend to having more bootcamps, both physical and online.",
    active: false,
  },
];

export function Plans() {
  return (
    <section
      id="plans"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-white/10 bg-black px-6 py-16 text-white md:px-14 lg:px-20"
    >
      {/* Background robots image kept sharp */}
      <Image
        src="/mission-robots.webp"
        alt="Robots AI Background"
        fill
        unoptimized
        className="object-cover object-center"
      />
      {/* Right-side gradient so the left side of the photo stays clear and right text pops */}
      <div className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/60 to-transparent" />

      {/* Right-Corner Compact Vertical Roadmap */}
      <div className="relative z-10 flex w-full justify-end">
        <div className="w-full max-w-md text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
            Roadmap
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Plans
          </h2>

          {/* Vertical Progression Timeline */}
          <ol className="mt-6 space-y-4 border-l border-white/25 pl-5">
            {plans.map((plan) => (
              <li key={plan.tag} className="relative">
                {/* Timeline node */}
                <span
                  className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border ${
                    plan.active
                      ? "border-white bg-white"
                      : "border-white/50 bg-black"
                  }`}
                />
                <div className="flex items-baseline gap-2.5">
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${
                      plan.active ? "text-white" : "text-white/55"
                    }`}
                  >
                    {plan.tag}
                  </span>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white sm:text-base">
                    {plan.title}
                  </h3>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-[13px]">
                  {plan.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
