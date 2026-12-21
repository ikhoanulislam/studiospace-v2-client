import type { ReactNode } from "react";
import RoleGuard from "@/components/auth/role-guard";
import AdminWorkspace from "@/components/dashboard/admin-workspace";

export default function ProtectedLayout({
  children
}: {
  children: ReactNode
}) {
  return (
    <RoleGuard allowed={["admin"]}>
      <AdminWorkspace>
        {children}
      </AdminWorkspace>
    </RoleGuard>
  );
}
