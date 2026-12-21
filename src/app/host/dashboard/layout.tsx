import type { ReactNode } from "react";
import RoleGuard from "@/components/auth/role-guard";
import HostWorkspace from "@/components/dashboard/host-workspace";

export default function ProtectedLayout({
  children
}: {
  children: ReactNode
}) {
  return (
    <RoleGuard allowed={["host"]}>
      <HostWorkspace>
        {children}
      </HostWorkspace>
    </RoleGuard>
  );
}
