import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Computer Vision Africa (CVA) — Building Africa's Next Generation of AI Startups",
  description:
    "Computer Vision Africa empowers African innovators with free AI & Computer Vision training, mentorship, and startup incubation to solve real African problems.",
  openGraph: {
    title: "Computer Vision Africa (CVA)",
    description:
      "Be part of building Africa's next generation of AI startups. 1,000+ global members, targeting 100 AI startups solving African problems.",
    type: "website",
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
