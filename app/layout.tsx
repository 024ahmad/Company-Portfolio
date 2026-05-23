import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollRevealInit from "./components/ScrollRevealInit";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://devspheresolution.com";

const OG_TITLE = "DevSphere Solution — AI-Powered Software & Web Development";
const OG_DESCRIPTION =
  "We craft AI-powered websites, agentic systems, chatbots, and full-stack apps that move businesses forward.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: OG_TITLE,
  description:
    "DevSphere Solution is a next-gen startup building AI-powered websites, agentic AI systems, chatbots, and full-stack applications for modern businesses.",
  keywords: [
    "DevSphere Solution",
    "Agentic AI",
    "Fullstack Development",
    "AI Chatbots",
    "Next.js Agency",
    "AI Website Development",
    "UI/UX Engineering",
  ],
  authors: [{ name: "DevSphere Solution" }],
  // OG / Twitter images are produced by `app/opengraph-image.tsx` and
  // `app/twitter-image.tsx` — Next.js auto-injects the og:image / twitter:image
  // tags from those files, so we only declare the textual fields here.
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: "DevSphere Solution",
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden">
        <ScrollRevealInit />
        {children}
      </body>
    </html>
  );
}
