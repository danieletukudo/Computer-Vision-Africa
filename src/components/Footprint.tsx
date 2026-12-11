"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X, ChevronLeft, ChevronRight, Expand } from "lucide-react";

const pastEventImages = [
  { src: "/events/page4_img1.jpeg", alt: "CVA Past Event Session 1" },
  { src: "/events/page5_img1.jpeg", alt: "CVA Past Event Session 2" },
  { src: "/events/page6_img1.jpeg", alt: "CVA Past Event Session 3" },
  { src: "/events/page6_img2.jpeg", alt: "CVA Past Event Session 4" },
  { src: "/events/page7_img1.jpeg", alt: "CVA Past Event Session 5" },
  { src: "/events/page7_img2.jpeg", alt: "CVA Past Event Session 6" },
  { src: "/events/page7_img3.jpeg", alt: "CVA Past Event Session 7" },
];

const upcomingEventImages = [
  { src: "/events/page8_img1.jpeg", alt: "CVA Upcoming Event 1" },
  { src: "/events/page8_img2.jpeg", alt: "CVA Upcoming Event 2" },
  { src: "/events/page9_img1.jpeg", alt: "CVA Upcoming Event 3" },
  { src: "/events/page9_img2.jpeg", alt: "CVA Upcoming Event 4" },
  { src: "/events/page9_img3.jpeg", alt: "CVA Upcoming Event 5" },
  { src: "/events/page10_img1.jpeg", alt: "CVA Upcoming Event 6" },
];

export function Footprint() {
  const [tab, setTab] = useState<"past" | "upcoming">("past");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const images = tab === "past" ? pastEventImages : upcomingEventImages;

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const prevImage = () =>
    setLightboxIdx((i) =>
      i === null ? null : (i - 1 + images.length) % images.length
    );
  const nextImage = () =>
    setLightboxIdx((i) => (i === null ? null : (i + 1) % images.length));

  return (
    <section
      id="events"
      className="relative w-full overflow-hidden border-b border-white/10 bg-black px-6 py-20 text-white md:px-14 lg:px-20"
    >
      {/* Atmospheric dark summit hall background */}
      <Image
        src="/events-bg.jpg"
        alt="CVA Events Background"
        fill
        unoptimized
        className="object-cover object-center opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/70 to-black/90" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header & Tab Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
              Community Events
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              Past &amp; Upcoming Sessions
            </h2>
          </div>

          <div className="inline-flex rounded-[2px] border border-white/25 bg-black/50 p-1">
            <button
              type="button"
              onClick={() => {
                setTab("past");
                setLightboxIdx(null);
              }}
              className={`rounded-[2px] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                tab === "past"
                  ? "bg-white text-black"
                  : "text-white/75 hover:text-white"
              }`}
            >
              Past Events ({pastEventImages.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("upcoming");
                setLightboxIdx(null);
              }}
              className={`rounded-[2px] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                tab === "upcoming"
                  ? "bg-white text-black"
                  : "text-white/75 hover:text-white"
              }`}
            >
              Upcoming ({upcomingEventImages.length})
            </button>
          </div>
        </div>

        {/* Natural-Aspect-Ratio Masonry Gallery (Zero Black Bars!) */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => openLightbox(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-lg border border-white/15 bg-black/40 text-left shadow-xl transition-all hover:border-white/50 focus:outline-none"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-black/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                  <Expand className="h-3 w-3" />
                  View
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="https://bit.ly/47GDF1Q"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[2px] border border-white/40 bg-black/50 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:border-white hover:bg-white hover:text-black"
          >
            Join WhatsApp Community for Next Session
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-6 right-6 rounded-full border border-white/25 bg-black/70 p-2.5 text-white transition-colors hover:bg-white hover:text-black"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 rounded-full border border-white/25 bg-black/70 p-2.5 text-white transition-colors hover:bg-white hover:text-black sm:left-8"
            aria-label="Previous event"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[lightboxIdx].src}
            alt={images[lightboxIdx].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[90vw] rounded-lg border border-white/15 object-contain shadow-2xl"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 rounded-full border border-white/25 bg-black/70 p-2.5 text-white transition-colors hover:bg-white hover:text-black sm:right-8"
            aria-label="Next event"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
