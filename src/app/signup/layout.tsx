import type { ReactNode } from "react";
import AuthVisual from "@/components/auth/auth-visual";

export default function AuthLayout({
  children
}: {
  children: ReactNode
}) {
  return (
    <div className="ss-auth-shell">

      <AuthVisual variant="signup" />

      <div className="ss-auth-form-side">
        {children}
      </div>

    </div>
  );
}
