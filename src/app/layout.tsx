import "./analytics.css";
import "./wishlist.css";
import MasterMotion from "@/components/motion/master-motion";
import "./master-motion.css";
import CreativeFooterCTA from "@/components/layout/creative-footer-cta";

import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./customer-experience.css";
import "./navigation-final.css";
import "./studio-gallery.css";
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
import "./refinement.css";
import "./premium-motion.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Providers from "./providers";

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
        <Providers><MasterMotion>
          <Suspense fallback={<div className="h-20" />}>
            <Navbar />
          </Suspense>

          <main className="min-h-screen">{children}</main>

          <CreativeFooterCTA />
          <Footer />
        </MasterMotion></Providers>
      </body>
    </html>
  );
}






















