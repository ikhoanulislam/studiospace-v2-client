import type { ReactNode } from "react";
import CinematicPageBanner from "@/components/visual/cinematic-page-banner";

export default function PageLayout({
  children
}: {
  children: ReactNode
}) {
  return (
    <>
      <CinematicPageBanner variant="contact" />
      {children}
    </>
  );
}
