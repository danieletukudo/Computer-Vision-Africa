"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

const roles = [
  "Sponsor / Grant Partner",
  "Physical Venue Host",
  "Incubator / Investor",
  "Volunteer / Speaker",
  "Enquiry",
];

export function GetInTouch() {
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function getWhatsAppUrl() {
    const lines = [
      `Hello CVA! I'm reaching out from the website.`,
      `Role: ${selectedRole}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      message.trim() ? `Message: ${message.trim()}` : null,
    ].filter(Boolean);
    return `https://wa.me/254748703778?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/computervisionafrica@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            role: selectedRole,
            message: message.trim() || "(No additional message provided)",
            _subject: `CVA Get in Touch: ${selectedRole} — ${name.trim()}`,
            _template: "table",
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Could not send email right now.");
      }

      setSubmitted(true);
    } catch {
      setError(
        "Email delivery failed. Please try again or send your message via WhatsApp below."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="flex min-h-[85vh] w-full items-center justify-center border-b border-white/10 bg-black px-6 py-24 text-white md:px-14 lg:px-20"
    >
      <div className="w-full max-w-lg rounded-3xl border border-white/20 bg-[#0d0f12] p-7 text-white shadow-2xl sm:p-9">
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
              <strong className="text-white">{selectedRole}</strong> and will
              reach out to <strong className="text-white">{email}</strong>.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-emerald-400/50 bg-emerald-500/15 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-emerald-300 transition-colors hover:bg-emerald-500/25"
              >
                Also Send on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setError(null);
                  setName("");
                  setEmail("");
                  setMessage("");
                }}
                className="rounded-full bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-black hover:opacity-90"
              >
                Send Another
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
              Fuel the Mission
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-white">
              Get in Touch
            </h2>
            <p className="mt-1.5 text-xs text-white/70">
              Sponsor a bootcamp, offer a physical venue, mentor builders, or
              back CVA startups.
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
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-white/20 bg-black/60 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-white"
                />
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-white/20 bg-black/60 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-white"
                />
              </div>

              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How would you like to collaborate? (Optional)"
                className="w-full rounded-xl border border-white/20 bg-black/60 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-white"
              />

              {error && <p className="text-xs text-red-400">{error}</p>}

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 rounded-full bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send to Email"}
                </button>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/15 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300 transition-colors hover:bg-emerald-500/25"
                >
                  WhatsApp
                </a>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
