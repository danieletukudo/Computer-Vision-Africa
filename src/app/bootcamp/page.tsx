import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, CalendarDays, Plus, Brain, ScanEye, CodeXml, MessagesSquare, Workflow, Braces, Cloud, Lightbulb } from "lucide-react";
import { campaign, curriculum, dates, faq, links, opportunities, sponsors } from "@/lib/bootcamp";
import { Action, Brand, Header, Heading, Register } from "./_components/Elements";
import { Vision } from "./_components/Vision";
import styles from "./page.module.css";

const title = `${campaign.name} — ${campaign.title} 2027`;
const social = { title, description: campaign.description, images: ["/logo.png"] };
export const metadata: Metadata = {
  title, description: campaign.description, alternates: { canonical: "/bootcamp" },
  openGraph: { ...social, url: "/bootcamp", siteName: campaign.organizer },
  twitter: { ...social, card: "summary" },
};

const wrap = "mx-auto max-w-7xl px-5 sm:px-8 lg:px-12";
const section = wrap + " py-16 md:py-24 lg:py-28";
const split = " grid gap-8 md:grid-cols-2 md:gap-16";
const dark = "bg-[#062c24] text-white";
const icons = [Brain, ScanEye, CodeXml, MessagesSquare, Workflow, Braces, Cloud, Lightbulb];

function Hero() {
  return <>
    <section id="hero" className={dark}>
      <div className={wrap + " grid items-center gap-5 pt-14 pb-6 md:grid-cols-[1.12fr_1fr] md:py-20"}>
        <div>
          <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[.16em] text-[#9bf6c8] before:h-px before:w-9 before:bg-current">{campaign.organizer} presents</p>
          <h1 className="font-display text-[clamp(3.1rem,6.6vw,6.4rem)] font-semibold leading-[.99] tracking-[-.055em]">
            {campaign.name}<span className="block max-w-[5em] text-[#9bf6c8]">{campaign.title}</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">{campaign.description}</p>
          <p className="mt-6 flex items-center gap-3 text-sm font-medium sm:text-base"><CalendarDays size={19} className="text-[#9bf6c8]"/>{dates}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-6 md:flex-wrap">
            <Register/><a href={links.curriculum} className="flex min-h-11 items-center justify-center gap-2 text-sm font-semibold hover:underline">Explore curriculum <ArrowDown size={16}/></a>
          </div>
        </div>
        <Vision/>
      </div>
    </section>
    <section id="details" aria-label="Programme details" className="bg-[#dbf6e9]">
      <dl className={wrap + " grid grid-cols-2 gap-7 py-10 lg:grid-cols-[1fr_1.3fr_1.4fr_.55fr]"}>
        {[["Start date", campaign.start], ["Advertised duration", campaign.duration], ["Eligibility", campaign.eligibility], ["Cost", campaign.cost]].map(([label,value]) =>
          <div key={label}><dt className="font-mono text-xs uppercase tracking-widest">{label}</dt>
            <dd className="mt-2 font-display text-lg font-semibold leading-tight lg:text-xl">{value}</dd></div>)}
      </dl>
    </section>
  </>;
}

function Learning() {
  return <>
    <section id="about" className={section + split}>
      <Heading label={`About ${campaign.name}`}>From foundations to deployment.</Heading>
      <p className="text-lg leading-relaxed">{campaign.organizer} brings practical AI training and mentorship together in one free bootcamp. {campaign.about}</p>
    </section>
    <section id="curriculum" className="bg-[#eef3ed]">
      <div className={section}>
        <Heading label="Curriculum">What you’ll learn</Heading>
        <div className="mt-12 grid gap-x-9 sm:grid-cols-2 lg:grid-cols-4">
          {curriculum.map(([topic,text], i) => {
            const Icon = icons[i];
            return <article key={topic} className="border-t border-[#062c24]/25 py-8">
              <div className="mb-6 flex justify-between text-[#147354]"><Icon size={30} strokeWidth={1.6}/><span className="font-mono text-sm">0{i+1}</span></div>
              <h3 className="font-display text-xl font-semibold">{topic}</h3>
              <p className="mt-3 leading-relaxed">{text}</p>
            </article>;
          })}
        </div>
        <Action href={links.register}>{campaign.registrationLabel}</Action>
      </div>
    </section>
    <section id="schedule" className={section + split}>
      <div><Heading label="Programme schedule">Key dates</Heading><p className="mt-5 max-w-sm">{campaign.schedule}</p></div>
      <ol className="ml-2">
        {[[campaign.start,"Bootcamp begins"],[campaign.end,"Bootcamp concludes"]].map(([date,label]) =>
          <li key={date} className="relative pl-8 first:pb-10 first:after:absolute first:after:inset-y-2 first:after:left-0 first:after:w-px first:after:bg-emerald-700 before:absolute before:top-2 before:-left-1.5 before:size-3 before:rounded-full before:bg-emerald-700">
            <p className="font-display text-2xl font-semibold">{date}</p>{label}
          </li>)}
      </ol>
    </section>
  </>;
}

function Community() {
  return <>
    <section id="speakers" className={dark}>
      <div className={section + split + " items-center"}>
        <Heading label="Speakers & mentors">Help shape the next generation of AI talent.</Heading>
        <div><p className="mb-4 text-lg leading-relaxed">{campaign.speakers}</p>
          <Action href={links.speaker}>Apply to speak or mentor</Action></div>
      </div>
    </section>
    <section id="involved" className={section}>
      <Heading label="Get involved">Support {campaign.name}</Heading>
      <div className="mt-10 grid gap-x-16 md:grid-cols-2">
        {opportunities.map(({id,title,text,action,href}) =>
          <article key={id} id={id} className="flex flex-col items-start border-t border-black/20 py-8">
            <h3 className="font-display text-2xl font-semibold">{title}</h3>
            <p className="my-3 max-w-md grow leading-relaxed">{text}</p><Action href={href}>{action}</Action>
          </article>)}
      </div>
      <p>For sponsorships and partnerships, contact CVA on <Action href={links.whatsapp}>WhatsApp {links.phone}</Action></p>
      <div id="supporters" className="mt-12 flex flex-wrap items-center justify-between gap-8 border-t border-black/20 pt-12">
        <h3 className="font-display text-2xl font-semibold">Our bootcamp sponsors</h3>
        <div className="flex items-center gap-6">{sponsors.map(([name,src]) =>
          <Image key={src} loading="eager" width={180} height={65} className="h-14 w-28 object-contain mix-blend-multiply sm:w-40" src={src} alt={name}/>)}</div>
      </div>
    </section>
  </>;
}

export default function BootcampPage() {
  return <div id="top" className={styles.page}>
    <a href="#hero" className="sr-only z-30 bg-white focus:not-sr-only focus:fixed">Skip to main content</a>
    <Header/>
    <main>
      <Hero/><Learning/><Community/>
      <section id="faq" className="bg-[#eef3ed]">
        <div className={section + split}>
          <Heading label="FAQ">Frequently asked questions</Heading>
          <div>{faq.map(([q,a]) =>
            <details key={q} className="group border-t border-black/20 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg font-semibold">{q}<Plus className="shrink-0 group-open:rotate-45 motion-safe:transition-transform"/></summary>
              <p className="pb-6 leading-relaxed">{a}</p>
            </details>)}</div>
        </div>
      </section>
      <section id="register" className={dark}>
        <div className={section + " text-center"}>
          <Heading label="Registration">Ready to build with AI?</Heading>
          <p className="my-6">{dates} · {campaign.cost}</p>
          <p>{campaign.registrationStatus}</p>
          <Action href={links.email}>Enquire about registration</Action>
          {links.preview && <aside className="mt-6 text-sm text-[#9bf6c8]">
            Development only · Unverified form<br/><Action href={links.preview}>Preview registration candidate</Action>
          </aside>}
        </div>
      </section>
    </main>
    <footer className={dark + " border-t border-white/20"}>
      <div className={wrap + " flex flex-wrap items-center justify-between gap-6 py-10"}>
        <Brand/><Action href={links.home}>Community homepage</Action><Action href={links.email}>Contact CVA</Action>
      </div>
    </footer>
  </div>;
}
