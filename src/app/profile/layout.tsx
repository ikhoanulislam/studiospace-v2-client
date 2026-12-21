import type { ReactNode } from "react";
import CustomerWorkspace from "@/components/dashboard/customer-workspace";

export default function WorkspaceLayout({
  children
}: {
  children: ReactNode
}) {
  return (
    <CustomerWorkspace>
      {children}
    </CustomerWorkspace>
  );
}
