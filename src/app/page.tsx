import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { CommunityImpact } from "@/components/CommunityImpact";
import { WhatWeDo } from "@/components/WhatWeDo";
import { Plans } from "@/components/Plans";
import { Announcements } from "@/components/Announcements";
import { Partners } from "@/components/Partners";
import { GetInvolved } from "@/components/GetInvolved";
import { FAQ, faqItems } from "@/components/FAQ";
import { GetInTouch } from "@/components/GetInTouch";
import { Footer } from "@/components/Footer";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  FOUNDER_NAME,
  FOUNDING_DATE,
  FOUNDING_LOCATION,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/site";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: SITE_SHORT_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: SITE_DESCRIPTION,
    founder: {
      "@type": "Person",
      name: FOUNDER_NAME,
    },
    foundingDate: FOUNDING_DATE,
    foundingLocation: {
      "@type": "Place",
      name: FOUNDING_LOCATION,
    },
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    areaServed: [
      "Africa",
      "Nigeria",
      "Ghana",
      "Kenya",
      "Rwanda",
      "Worldwide",
    ],
    knowsAbout: [
      "Computer Vision",
      "Artificial Intelligence",
      "Deep Learning",
      "Convolutional Neural Networks",
      "Large Language Models",
      "AI Agents",
      "Python",
      "Cloud AI Deployment",
      "AI Startups in Africa",
    ],
    sameAs: [...SOCIAL_LINKS],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: SITE_SHORT_NAME,
    url: SITE_URL,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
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
        <FAQ />
        <GetInTouch />
      </main>
      <Footer />
    </div>
  );
}
