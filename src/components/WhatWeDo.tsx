import Image from "next/image";

const topics = [
  {
    number: "01",
    title: "AI, Neural Networks & Deep Learning Mathematics",
  },
  {
    number: "02",
    title: "Computer Vision, CNNs & Their Mathematics",
  },
  {
    number: "03",
    title: "Computer Vision & AI with Python",
  },
  {
    number: "04",
    title: "Large Language Models (LLMs)",
  },
  {
    number: "05",
    title: "AI Agents & Agentic Systems",
  },
  {
    number: "06",
    title: "Building APIs for AI Applications",
  },
  {
    number: "07",
    title: "Deploying AI Models on Google Cloud & AWS",
  },
  {
    number: "08",
    title: "Setting Up & Running Your Own AI Servers",
  },
  {
    number: "09",
    title: "Hands-On AI Implementations",
  },
  {
    number: "10",
    title: "Turning AI Ideas into Startups",
  },
  {
    number: "11",
    title:
      "Real-World AI Applications in Health, Agriculture, Security & More",
  },
];

export function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-white/10 bg-black px-6 py-16 text-white md:px-14 lg:px-20"
    >
      {/* Background image kept sharp and unblurred */}
      <Image
        src="/what-we-do-bg.webp"
        alt="Computer vision object detection bounding boxes identifying vehicles, bicycles, and pedestrians"
        fill
        unoptimized
        className="object-cover object-center"
      />
      {/* Right-side gradient so the left side of the photo stays clear and right text pops */}
      <div className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/60 to-transparent" />

      {/* Right-Corner Compact Vertical Timeline (matches Plans & Roadmap style) */}
      <div className="relative z-10 flex w-full justify-end -translate-y-40">
        <div className="w-full max-w-md text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
            What We Cover
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            What We Discuss, Build &amp; Explore at CVA
          </h2>

          {/* Vertical Timeline */}
          <ol className="mt-6 space-y-3 border-l border-white/25 pl-5">
            {topics.map((topic) => (
              <li key={topic.number} className="relative">
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-white bg-white" />
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                    {topic.number}
                  </span>
                  <h3 className="font-display text-sm font-bold tracking-wide text-white sm:text-[15px]">
                    {topic.title}
                  </h3>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
