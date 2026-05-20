import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevSphere Solution — AI-Powered Software & Web Development",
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
  openGraph: {
    title: "DevSphere Solution — AI-Powered Software & Web Development",
    description:
      "We craft AI-powered websites, agentic systems, chatbots, and full-stack apps that move businesses forward.",
    type: "website",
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
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
