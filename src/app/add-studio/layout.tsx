import type { ReactNode } from "react";
import HostWorkspace from "@/components/dashboard/host-workspace";

export default function HostLayout({
  children
}: {
  children: ReactNode
}) {
  return (
    <HostWorkspace>
      {children}
    </HostWorkspace>
  );
}
