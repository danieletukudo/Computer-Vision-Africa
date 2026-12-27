import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { campaign, links, navigation } from "@/lib/bootcamp";
import { Menu } from "./Menu";

export function Brand() {
  return <a className="flex items-center gap-2.5" href={links.home}>
    <Image src="/logo-dark.png" width={144} height={64} alt={campaign.organizer} className="w-28 sm:w-36"/>
  </a>;
}

export function Register({ compact = false }: { compact?: boolean }) {
  return <a href={links.register}
    className={`inline-flex min-h-11 items-center justify-center gap-3 rounded-md bg-[#9bf6c8] font-semibold text-[#062c24] transition-colors hover:bg-white ${compact ? "px-4 text-sm" : "px-6 py-4"}`}>
    {compact ? "Registration" : campaign.registrationLabel}
    {!compact && <ArrowDown size={18}/>}
  </a>;
}

export function Header() {
  const items = navigation.map(([label, href]) =>
    <a className="block py-3 hover:underline underline-offset-4" key={href} href={href}>{label}</a>);
  return <header className="sticky top-0 z-20 border-b border-white/15 bg-[#062c24] text-white">
    <nav aria-label={campaign.name} className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-8 lg:h-21 lg:px-12">
      <Brand/>
      <div className="hidden gap-6 text-sm lg:flex xl:gap-9">{items}</div>
      <div className="flex items-center gap-1"><Register compact/><Menu>{items}</Menu></div>
    </nav>
  </header>;
}

export function Heading({ label, children }: { label: string; children: React.ReactNode }) {
  return <div>
    <p className="mb-4 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[.15em] before:h-px before:w-8 before:bg-current">{label}</p>
    <h2 className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-.045em] md:text-5xl xl:text-[3.5rem]">{children}</h2>
  </div>;
}

export function Action({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-5 hover:decoration-2" href={href}>
    {children}{href.startsWith("#") ? <ArrowDown size={17}/> : <ArrowUpRight size={17}/>}
  </a>;
}
