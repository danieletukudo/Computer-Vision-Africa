import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { CommunityImpact } from "@/components/CommunityImpact";
import { WhatWeDo } from "@/components/WhatWeDo";
import { Plans } from "@/components/Plans";
import { Announcements } from "@/components/Announcements";
import { Partners } from "@/components/Partners";
import { GetInvolved } from "@/components/GetInvolved";
import { GetInTouch } from "@/components/GetInTouch";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Mission />
        <CommunityImpact />
        <WhatWeDo />
        <Plans />
        <GetInvolved />
        <Announcements />
        <Partners />
        <GetInTouch />
      </main>
      <Footer />
    </div>
  );
}
