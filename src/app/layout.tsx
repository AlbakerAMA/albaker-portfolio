import type { Metadata } from "next";
import { Righteous, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import ChatAssistant from "@/components/ui/ChatAssistant";

const righteous = Righteous({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-righteous",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://albaker.me"),
  title: "Albaker Ahmed | Full-Stack Developer & ML Engineer",
  description:
    "Official portfolio of Albaker Ahmed — crafting high-performance, resilient, and immersive digital experiences and AI-driven platforms.",
  keywords: [
    "Albaker Ahmed",
    "Full Stack Developer",
    "Machine Learning Engineer",
    "Next.js Developer",
    "Creative Developer",
    "React",
    "TypeScript",
    "Python",
    "HereX",
    "Kigali",
    "Rwanda",
    "Aswan",
    "Egypt",
  ],
  authors: [{ name: "Albaker Ahmed" }],
  openGraph: {
    title: "Albaker Ahmed | Full-Stack Developer & ML Engineer",
    description:
      "Explore Albaker Ahmed's portfolio showcasing full-stack systems, creative engineering, and AI platforms.",
    url: "https://albaker.me",
    siteName: "Albaker Ahmed Portfolio",
    images: [
      {
        url: "/images/team-albaker.jpg",
        width: 1200,
        height: 630,
        alt: "Albaker Ahmed Portrait",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Albaker Ahmed | Full-Stack Developer & ML Engineer",
    description:
      "Crafting high-performance, resilient, and immersive digital platforms.",
    images: ["/images/team-albaker.jpg"],
  },
  icons: {
    icon: [
      { url: "/images/albaker-profile.jpg", type: "image/jpeg" },
    ],
    shortcut: ["/images/albaker-profile.jpg"],
    apple: [
      { url: "/images/albaker-profile.jpg", sizes: "180x180", type: "image/jpeg" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${righteous.variable} ${inter.variable}`}>
      <body className="antialiased bg-main text-sec selection:bg-thr selection:text-black">
        <div className="noise-overlay" aria-hidden="true" />
        <SmoothScroll>{children}</SmoothScroll>
        <ChatAssistant />
      </body>
    </html>
  );
}
