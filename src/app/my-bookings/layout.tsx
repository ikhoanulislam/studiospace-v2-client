import type { ReactNode } from "react";
import RoleGuard from "@/components/auth/role-guard";
import CustomerWorkspace from "@/components/dashboard/customer-workspace";

export default function ProtectedLayout({
  children
}: {
  children: ReactNode
}) {
  return (
    <RoleGuard allowed={["customer", "host"]}>
      <CustomerWorkspace>
        {children}
      </CustomerWorkspace>
    </RoleGuard>
  );
}
