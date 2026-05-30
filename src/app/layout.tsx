import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Preet Sagar | AI Engineer • Backend Developer • Problem Solver",
  description: "Computer Science student at KIET Group of Institutions specializing in Retrieval-Augmented Generation (RAG), Machine Learning, System Design, and high-performance Cloud and Database Architectures.",
  keywords: [
    "Preet Sagar", "AI Engineer", "Backend Developer", "Machine Learning", "System Design", 
    "RAG", "Retrieval-Augmented Generation", "FastAPI", "Flask", "Docker", "LeetCode", "Portfolio"
  ],
  authors: [{ name: "Preet Sagar" }],
  openGraph: {
    title: "Preet Sagar | AI Engineer & Backend Developer",
    description: "Computer Science portfolio highlighting AI systems, matching engines, and data pipelines.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Preet Sagar | AI Engineer • Backend Developer",
    description: "Computer Science portfolio highlighting AI systems, matching engines, and data pipelines.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-zinc-100 selection:bg-violet-500/30 selection:text-white`}
      >
        {children}
        <Toaster theme="dark" closeButton richColors position="top-right" />
      </body>
    </html>
  );
}
