"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function useCountUp(target: number, active: boolean, duration = 1800) {
  const [count, setCount] = useState(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!active) {
      if (hasAnimatedRef.current) {
        setCount(0);
      }
      return;
    }

    hasAnimatedRef.current = true;
    let startTime: number | null = null;
    let rafId: number;

    const tick = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, active, duration]);

  return count;
}

export function CommunityImpact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const membersCount = useCountUp(3000, inView, 2000);
  const countriesCount = useCountUp(104, inView, 1800);
  const sessionsCount = useCountUp(30, inView, 1600);

  return (
    <section
      ref={sectionRef}
      id="impact"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b border-white/10 bg-black px-6 py-12 text-white md:px-12 lg:px-14"
    >
      {/* Top Row: Left Footprint Heading + Right 30+ Bootcamps Counter */}
      <div className="relative z-10 flex w-full flex-col justify-between gap-6 lg:flex-row lg:items-start">
        <div className="max-w-2xl text-left">
          <h2 className="font-display text-2xl font-bold uppercase leading-[1.15] tracking-tight text-white sm:text-3xl lg:text-4xl">
            Global Community Footprint
            <br />
            of{" "}
            <span className="tabular-nums text-emerald-400">
              {membersCount.toLocaleString()}+
            </span>{" "}
            members
          </h2>
          <p className="mt-2 font-display text-lg font-semibold uppercase tracking-wide text-white/85 sm:text-xl lg:text-2xl">
            Representing Diverse Communities Across{" "}
            <span className="tabular-nums text-emerald-400">
              {countriesCount}
            </span>{" "}
            Countries
          </p>
        </div>

        {/* Top-Right Corner Counter: 30+ Bootcamps & Sessions */}
        <div className="max-w-xs text-left lg:text-right">
          <div className="font-display text-3xl font-bold uppercase leading-none tracking-tight text-emerald-400 tabular-nums sm:text-4xl lg:text-5xl">
            {sessionsCount}+
          </div>
          <p className="mt-2 font-display text-sm font-semibold uppercase tracking-wide text-white sm:text-base">
            Bootcamps &amp; Sessions Combined
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/60">
            Over the Past 3 Years
          </p>
        </div>
      </div>

      {/* Full-width transparent world map taking over the section */}
      <div className="relative my-4 aspect-[16/9] w-full">
        <Image
          src="/world-map-transparent.png"
          alt="Global Community Footprint — 104 Countries Represented by Applicants & Members"
          fill
          unoptimized
          className="object-contain"
          priority
        />
      </div>

      {/* Bottom-left corner copy tucked into the open space on desktop */}
      <div className="relative z-10 max-w-sm space-y-2.5 lg:absolute lg:bottom-10 lg:left-14">
        <p className="text-sm leading-relaxed text-white/85">
          Over the past 3 years, Computer Vision Africa has also impacted
          Africans in Africa and in the diaspora, connecting, mentoring, and
          training{" "}
          <span className="font-semibold tabular-nums text-white">
            {membersCount.toLocaleString()}+
          </span>{" "}
          builders, learners, and mentors worldwide.
        </p>
        <div className="border-t border-white/15 pt-2.5 text-xs text-white/60">
          <p className="font-semibold uppercase tracking-wider text-emerald-400">
            Global Community Footprint
          </p>
          <p className="mt-0.5">
            Colored marker and Country Represented by Applicants &amp; Members.
            Note: Highlighting community members and applicants across{" "}
            {countriesCount} countries worldwide.
          </p>
        </div>
      </div>
    </section>
  );
}
