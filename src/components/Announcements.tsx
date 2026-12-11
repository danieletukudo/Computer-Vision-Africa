"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  Expand,
} from "lucide-react";

type FeedItem = {
  id: string;
  tag: string;
  date: string;
  title: string;
  summary: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
};

const announcementItems: FeedItem[] = [
  {
    id: "ann-1",
    tag: "Bootcamp",
    date: "Now Open",
    title: "Next Computer Vision & AI Bootcamp Cohort",
    summary:
      "Community onboarding is open for builders across Africa and the diaspora. Free hands-on training in Computer Vision, LLMs, and AI Agents to build real startups.",
    image: "/events/page8_img1.jpeg",
    ctaLabel: "Join WhatsApp Channel",
    ctaHref: "https://bit.ly/47GDF1Q",
    external: true,
  },
  {
    id: "ann-2",
    tag: "Call for Hosts",
    date: "Ongoing",
    title: "Physical Venue Partners & Local Assistants",
    summary:
      "We are expanding physical bootcamps and meetups across Nigeria, Ghana, Kenya, Rwanda, and beyond. Have a physical space or want to co-host in your city?",
    image: "/events/page9_img1.jpeg",
    ctaLabel: "Offer a Venue",
    ctaHref: "#get-involved",
  },
  {
    id: "ann-3",
    tag: "Startups",
    date: "100 Startups Goal",
    title: "Investors & Incubators — Back CVA Cohorts",
    summary:
      "Teams trained in CVA bootcamps are building real AI solutions for healthcare, agriculture, security, and infrastructure. Connect with us to mentor or fund cohorts.",
    image: "/events/page10_img1.jpeg",
    ctaLabel: "Partner With Us",
    ctaHref: "#get-involved",
  },
];

const pastEventItems: FeedItem[] = [
  {
    id: "past-1",
    tag: "Past Event",
    date: "Community Session",
    title: "Computer Vision & AI Technical Bootcamp",
    summary:
      "Hands-on technical session equipping African builders with foundational and applied Computer Vision skills alongside global speakers.",
    image: "/events/page4_img1.jpeg",
    ctaLabel: "Join Next Session",
    ctaHref: "https://bit.ly/47GDF1Q",
    external: true,
  },
  {
    id: "past-2",
    tag: "Past Event",
    date: "Community Session",
    title: "Applied AI & Real-World Problem Solving",
    summary:
      "Interactive workshop guiding community members from AI concepts to building practical prototypes targeting African challenges.",
    image: "/events/page5_img1.jpeg",
    ctaLabel: "Join Next Session",
    ctaHref: "https://bit.ly/47GDF1Q",
    external: true,
  },
  {
    id: "past-3",
    tag: "Past Event",
    date: "Community Session",
    title: "Global Mentors & Engineering Deep Dive",
    summary:
      "Live mentorship and code walkthrough hosted with engineers from the US, Europe, India, and Nigeria.",
    image: "/events/page6_img1.jpeg",
    ctaLabel: "Join Next Session",
    ctaHref: "https://bit.ly/47GDF1Q",
    external: true,
  },
  {
    id: "past-4",
    tag: "Past Event",
    date: "Community Session",
    title: "CVA Community Builder Showcase",
    summary:
      "Showcasing community-built AI projects and connecting computer vision engineers with software developers.",
    image: "/events/page6_img2.jpeg",
    ctaLabel: "Join Next Session",
    ctaHref: "https://bit.ly/47GDF1Q",
    external: true,
  },
  {
    id: "past-5",
    tag: "Past Event",
    date: "Masterclass",
    title: "Computer Vision Masterclass Series",
    summary:
      "Free community masterclass introducing deep learning, object detection, and deployment workflows.",
    image: "/events/page7_img1.jpeg",
    ctaLabel: "Join Next Session",
    ctaHref: "https://bit.ly/47GDF1Q",
    external: true,
  },
  {
    id: "past-6",
    tag: "Past Event",
    date: "Masterclass",
    title: "AI Engineering & Startup Ideation",
    summary:
      "Session focused on identifying high-impact local problems and turning AI models into scalable African startups.",
    image: "/events/page7_img2.jpeg",
    ctaLabel: "Join Next Session",
    ctaHref: "https://bit.ly/47GDF1Q",
    external: true,
  },
];

type Tab = "announcements" | "past";

export function Announcements() {
  const [tab, setTab] = useState<Tab>("announcements");
  const [modalIdx, setModalIdx] = useState<number | null>(null);
  const [pageStart, setPageStart] = useState(0);

  const items = tab === "announcements" ? announcementItems : pastEventItems;
  const VISIBLE = 3;
  const visibleItems = items.slice(pageStart, pageStart + VISIBLE);
  const canPrevPage = pageStart > 0;
  const canNextPage = pageStart + VISIBLE < items.length;
  const activeItem = modalIdx !== null ? items[modalIdx] : null;

  const closeModal = () => setModalIdx(null);
  const prevItem = () =>
    setModalIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
  const nextItem = () =>
    setModalIdx((i) => (i === null ? null : (i + 1) % items.length));

  return (
    <section
      id="announcements"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-white/10 bg-black px-6 py-20 text-white md:px-14 lg:px-20"
    >
      {/* Anchor alias so #events links also land here */}
      <div id="events" className="absolute top-0" />

      {/* Full-bleed keynote auditorium background */}
      <Image
        src="/announcements-bg.jpg"
        alt="CVA Announcements and Past Events"
        fill
        unoptimized
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/85" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Header + 2-Tab Pill Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              Announcements &amp; Past Events
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/55 p-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                setTab("announcements");
                setPageStart(0);
                setModalIdx(null);
              }}
              className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all ${
                tab === "announcements"
                  ? "bg-white text-black shadow-sm"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Announcements ({announcementItems.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("past");
                setPageStart(0);
                setModalIdx(null);
              }}
              className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all ${
                tab === "past"
                  ? "bg-white text-black shadow-sm"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Past Events ({pastEventItems.length})
            </button>
          </div>
        </div>

        {/* Single-Row 3-Card Showcase with Left/Right Arrows */}
        <div className="relative mt-12">
          <div className="grid gap-6 md:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setModalIdx(pageStart + idx)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/20 bg-black/65 text-left backdrop-blur-md transition-all hover:border-white/50 hover:bg-black/75 focus:outline-none"
              >
                {/* Tall Image Preview Area */}
                <div className="relative h-60 w-full overflow-hidden bg-black/80">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                    {item.tag}
                  </span>
                  <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-3 w-3" />
                    Expand
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs text-white/60">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{item.date}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/75">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Row Navigation Arrows when more than 3 items exist */}
          {items.length > VISIBLE && (
            <div className="mt-7 flex items-center justify-between">
              <span className="font-mono text-xs text-white/65">
                Showing {pageStart + 1}–{Math.min(pageStart + VISIBLE, items.length)} of{" "}
                {items.length}
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={!canPrevPage}
                  onClick={() => setPageStart((p) => Math.max(0, p - 1))}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition-all hover:border-white hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Previous events"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  disabled={!canNextPage}
                  onClick={() =>
                    setPageStart((p) =>
                      Math.min(items.length - VISIBLE, p + 1)
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition-all hover:border-white hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Next events"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA removed */}
      </div>

      {/* Unified Detail Modal (Image + Full Description + CTA) */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={closeModal}
        >
          {/* Prev Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevItem();
            }}
            className="hidden rounded-full border border-white/25 bg-black/70 p-2.5 text-white transition-colors hover:bg-white hover:text-black md:absolute md:left-6 md:block"
            aria-label="Previous item"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Modal Card */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/20 bg-[#0d0f12] text-white shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 z-20 rounded-full border border-white/20 bg-black/75 p-2 text-white transition-colors hover:bg-white hover:text-black"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left: Full Uncropped Image */}
            <div className="flex items-center justify-center bg-black p-4 md:col-span-7 md:p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[45vh] w-auto rounded-xl object-contain md:max-h-[78vh]"
              />
            </div>

            {/* Right: Full Details & Action */}
            <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-black">
                    {activeItem.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-white/60">
                    <Calendar className="h-3.5 w-3.5" />
                    {activeItem.date}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-white">
                  {activeItem.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  {activeItem.summary}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6">
                <a
                  href={activeItem.ctaHref}
                  target={activeItem.external ? "_blank" : undefined}
                  rel={activeItem.external ? "noopener noreferrer" : undefined}
                  onClick={() => !activeItem.external && closeModal()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-90"
                >
                  <span>{activeItem.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <div className="flex items-center justify-between text-xs text-white/50 md:hidden">
                  <button
                    type="button"
                    onClick={prevItem}
                    className="rounded-full border border-white/20 px-3 py-1.5 text-white"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={nextItem}
                    className="rounded-full border border-white/20 px-3 py-1.5 text-white"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextItem();
            }}
            className="hidden rounded-full border border-white/25 bg-black/70 p-2.5 text-white transition-colors hover:bg-white hover:text-black md:absolute md:right-6 md:block"
            aria-label="Next item"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
