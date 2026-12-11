import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const pageTitle = `${SITE_NAME} (${SITE_SHORT_NAME}) — Computer Vision & AI Startups in Africa`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: pageTitle,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Computer Vision Africa",
    "CVA",
    "Daniel Etukudo",
    "computer vision in Africa",
    "AI communities in Africa",
    "AI companies in Africa",
    "AI startups in Africa",
    "100 AI startups Africa",
    "African AI community",
    "computer vision bootcamps Africa",
    "AI bootcamps Nigeria Ghana Kenya Rwanda",
    "Lagos AI community",
    "deep learning Africa",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: pageTitle,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/hero-bg.jpg",
        width: 1280,
        height: 720,
        alt: "Computer Vision Africa — Building Africa's next generation of AI startups and talent",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@C_VisionAfrica",
    creator: "@C_VisionAfrica",
    title: pageTitle,
    description: SITE_DESCRIPTION,
    images: ["/hero-bg.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans bg-[#FAFAF8] text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">
        {children}
      </body>
    </html>
  );
}
