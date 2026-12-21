import CreativeFooterCTA from "@/components/layout/creative-footer-cta";
import AuroraEffects from "@/components/motion/aurora-effects";
import SignatureEffects from "@/components/motion/signature-effects";

import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./production-quality.css";
import "./booking-experience.css";
import "./workspace.css";
import "./admin-experience.css";
import "./host-experience.css";
import "./auth-experience.css";
import "./story-pages.css";
import "./brand-experience.css";
import "./marketplace.css";
import "./design-system.css";
import "./cinematic.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Providers from "./providers";
import MotionShell from "@/components/motion/motion-shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudioSpace | Creative Spaces, Endless Possibilities",
  description:
    "Discover and book inspiring creative studios, photography spaces, podcast rooms, and production studios.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        <Providers><AuroraEffects /><SignatureEffects /><MotionShell>
          <Suspense fallback={<div className="h-20" />}>
            <Navbar />
          </Suspense>

          <main className="min-h-screen">{children}</main>

          <CreativeFooterCTA />
          <Footer />
        </MotionShell></Providers>
      </body>
    </html>
  );
}














