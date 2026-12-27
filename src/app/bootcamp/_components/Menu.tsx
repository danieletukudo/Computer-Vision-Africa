"use client";

import { Menu as Bars, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

export function Menu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <div className="lg:hidden"
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={e => {
        if (e.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}>
      <button ref={button} className="grid size-11 place-items-center" aria-label="Bootcamp menu"
        aria-controls="mobile-links" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Bars />}
      </button>
      <div hidden={!open} id="mobile-links" onClick={() => setOpen(false)}
        className="absolute inset-x-0 top-full max-h-[75dvh] overflow-auto bg-[#062c24] px-6 pb-6 shadow-xl">
        {children}
      </div>
    </div>
  );
}
