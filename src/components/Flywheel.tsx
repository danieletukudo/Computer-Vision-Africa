import {
  GraduationCap,
  Users,
  Wrench,
  Handshake,
  Rocket,
  RefreshCw,
} from "lucide-react";

const steps = [
  {
    step: "Plan 01",
    title: "Host Bootcamps",
    description:
      "Run accessible online and physical Computer Vision & AI bootcamps across Africa.",
    icon: GraduationCap,
  },
  {
    step: "Plan 02",
    title: "Raise People",
    description:
      "Train and mentor builders to equip them with production-grade AI and engineering skills.",
    icon: Users,
  },
  {
    step: "Plan 03",
    title: "Build Real Solutions",
    description:
      "Everyone trained teams up to build real-world products solving urgent African problems.",
    icon: Wrench,
  },
  {
    step: "Plan 04",
    title: "Connect Investors & Incubators",
    description:
      "Pitch bootcamp-born startup ideas to investors and incubators ready to fund African AI.",
    icon: Handshake,
  },
  {
    step: "Plan 05",
    title: "Launch Startups",
    description:
      "Ship, deploy, and scale AI startups with partner hosting infrastructure and engineering support.",
    icon: Rocket,
  },
  {
    step: "Forward",
    title: "Reinvest & Raise More People",
    description:
      "Channel returns generated from launched startups back into hosting more physical and online bootcamps.",
    icon: RefreshCw,
    highlight: true,
  },
];

export function Flywheel() {
  return (
    <section
      id="flywheel"
      className="border-b border-gray-200/80 bg-[#FAFAF8] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Our Roadmap &amp; Flywheel
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
              From free bootcamps to 100 funded AI startups.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-gray-600">
            A self-sustaining ecosystem where training leads directly to
            real-world startups, and startup success funds the next wave of
            African innovators.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className={`rounded-2xl border p-6 transition-all ${
                  item.highlight
                    ? "border-emerald-300 bg-emerald-50/70"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.highlight
                        ? "bg-emerald-700 text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item.step}
                  </span>
                  <Icon
                    className={`h-5 w-5 ${
                      item.highlight ? "text-emerald-700" : "text-gray-500"
                    }`}
                  />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-gray-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
