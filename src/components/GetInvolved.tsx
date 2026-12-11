"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, X } from "lucide-react";

const fundingTracks = [
  {
    number: "01",
    title: "Government Sponsorships",
    description:
      "Partnering with public agencies to sponsor physical and online AI bootcamps across Africa.",
    active: true,
  },
  {
    number: "02",
    title: "Grants",
    description:
      "Research, education, and innovation grants to keep training 100% free for builders.",
    active: true,
  },
  {
    number: "03",
    title: "Donations",
    description:
      "Direct contributions supporting venues, equipment, and compute for cohorts.",
    active: false,
  },
  {
    number: "04",
    title: "Startup Reinvestment",
    description:
      "Reinvesting returns from CVA-launched startups to raise the next wave of founders.",
    active: false,
  },
];

const roles = [
  "Sponsor / Grant Partner",
  "Physical Venue Host",
  "Incubator / Investor",
  "Volunteer / Speaker",
];

export function GetInvolved() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section
      id="get-involved"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-white/10 bg-black px-6 py-16 text-white md:px-14 lg:px-20"
    >
      {/* Full-bleed robotis-k0 background image kept sharp */}
      <Image
        src="/fuel-mission.webp"
        alt="Fuel the Mission — Computer Vision Africa"
        fill
        unoptimized
        className="object-cover object-center"
      />
      {/* Left-side gradient so the right side of the photo stays clear and left text pops */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />

      {/* Left-Corner Compact Vertical Timeline */}
      <div className="relative z-10 flex w-full justify-start">
        <div className="w-full max-w-md text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
            Fuel the Mission
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            How Do We Plan to Fund This?
          </h2>

          {/* Vertical Timeline */}
          <ol className="mt-6 space-y-4 border-l border-white/25 pl-5">
            {fundingTracks.map((track) => (
              <li key={track.number} className="relative">
                <span
                  className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border ${
                    track.active
                      ? "border-white bg-white"
                      : "border-white/50 bg-black"
                  }`}
                />
                <div className="flex items-baseline gap-2.5">
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${
                      track.active ? "text-white" : "text-white/55"
                    }`}
                  >
                    {track.number}
                  </span>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white sm:text-base">
                    {track.title}
                  </h3>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-[13px]">
                  {track.description}
                </p>
              </li>
            ))}
          </ol>

          {/* Get in Touch Button -> Opens Popup Modal */}
          <div className="mt-8">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="group inline-flex items-center gap-3 rounded-full border border-white/40 bg-black/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white hover:text-black"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Popup Contact Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl border border-white/20 bg-[#0d0f12] p-7 text-white shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 rounded-full border border-white/20 bg-black/70 p-2 text-white transition-colors hover:bg-white hover:text-black"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Thank you, {name}!
                </h3>
                <p className="mt-2 text-sm text-white/75">
                  We received your interest as a{" "}
                  <strong className="text-white">{selectedRole}</strong> and
                  will reach out to{" "}
                  <strong className="text-white">{email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                    setModalOpen(false);
                  }}
                  className="mt-6 rounded-full bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-black hover:opacity-90"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                  Fuel the Mission
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-white">
                  Get in Touch
                </h3>
                <p className="mt-1.5 text-xs text-white/70">
                  Sponsor a bootcamp, offer a physical venue, mentor builders,
                  or back CVA startups.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {roles.map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setSelectedRole(role)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          selectedRole === role
                            ? "border-white bg-white text-black"
                            : "border-white/20 bg-transparent text-white/75 hover:border-white/50 hover:text-white"
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-white/20 bg-black/60 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-white"
                    />
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      className="w-full rounded-xl border border-white/20 bg-black/60 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-white"
                    />
                  </div>

                  <textarea
                    id="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How would you like to collaborate? (Optional)"
                    className="w-full rounded-xl border border-white/20 bg-black/60 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-white"
                  />

                  <button
                    type="submit"
                    className="w-full rounded-full bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-90"
                  >
                    Submit Interest
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
