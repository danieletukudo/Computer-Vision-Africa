"use client";

import { useEffect, useRef, useState } from "react";

export function SpinningMoon() {
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState<"A" | "B">("A");

  useEffect(() => {
    const videoA = videoARef.current;
    const videoB = videoBRef.current;
    if (!videoA || !videoB) return;

    const RATE = 0.28;
    const FADE_BEFORE_END = 1.2;

    videoA.playbackRate = RATE;
    videoB.playbackRate = RATE;

    let current: "A" | "B" = "A";
    let switching = false;

    const triggerSwitch = () => {
      if (switching) return;
      switching = true;

      const nextVideo = current === "A" ? videoB : videoA;
      nextVideo.currentTime = 0;
      nextVideo.playbackRate = RATE;
      nextVideo.play().catch(() => {});

      current = current === "A" ? "B" : "A";
      setActive(current);

      setTimeout(() => {
        switching = false;
      }, 1500);
    };

    const interval = setInterval(() => {
      const activeVideo = current === "A" ? videoA : videoB;
      if (activeVideo.paused) {
        activeVideo.playbackRate = RATE;
        activeVideo.play().catch(() => {});
      }
      const duration = activeVideo.duration;
      if (duration && !Number.isNaN(duration) && activeVideo.currentTime >= duration - FADE_BEFORE_END) {
        triggerSwitch();
      }
    }, 150);

    videoA.play().catch(() => {});

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      className="relative aspect-square w-full max-w-[700px] lg:max-w-[790px] overflow-hidden rounded-full"
      aria-label="Spinning moon"
    >
      <video
        ref={videoARef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className={`absolute inset-0 h-full w-full object-cover mix-blend-screen transition-opacity duration-1000 ease-in-out ${
          active === "A" ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src="/moon-spin-v2.mp4" type="video/mp4" />
      </video>

      <video
        ref={videoBRef}
        loop
        muted
        playsInline
        preload="auto"
        className={`absolute inset-0 h-full w-full object-cover mix-blend-screen transition-opacity duration-1000 ease-in-out ${
          active === "B" ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src="/moon-spin-v2.mp4" type="video/mp4" />
      </video>

      {/* Soft radial vignette so edges melt seamlessly into #000000 */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle, transparent 58%, rgba(0,0,0,0.85) 82%, #000000 100%)",
        }}
      />
    </div>
  );
}
