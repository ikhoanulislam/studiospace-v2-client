"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";
import Link from "next/link";

type Role = "customer" | "host" | "admin";

type Account = {
  role?: string;
  isHost?: boolean;
};

export function getAccountRole(user: Account): Role {
  if (user.role === "admin") return "admin";
  if (user.isHost === true) return "host";
  return "customer";
}

export function getRoleHome(role: Role) {
  if (role === "admin") return "/admin";
  if (role === "host") return "/host/dashboard";
  return "/my-bookings";
}

export default function RoleGuard({
  children,
  allowed
}: {
  children: ReactNode;
  allowed: Role[];
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [role, setRole] = useState<Role | null>(null);
  const [verifiedPath, setVerifiedPath] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function verify() {
      setError("");
      setRole(null);

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/auth/me`,
          {
            credentials: "include",
            cache: "no-store",
            signal: controller.signal
          }
        );

        if (response.status === 401) {
          sessionStorage.removeItem("user");
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to verify your session.");
        }

        const result = await response.json();

        if (!result.data) {
          throw new Error("Account information unavailable.");
        }

        if (controller.signal.aborted) return;

        const accountRole = getAccountRole(result.data);

        sessionStorage.setItem(
          "user",
          JSON.stringify(result.data)
        );

        setRole(accountRole);
        setVerifiedPath(pathname);

      } catch {
        if (!controller.signal.aborted) {
          setError("Session verification failed. Please retry.");
        }
      }
    }

    verify();

    return () => controller.abort();

  }, [router, pathname]);

  if (error) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <ShieldAlert className="mx-auto mb-5 text-red-500" size={48}/>
        <h1 className="text-2xl font-bold">{error}</h1>
        <button
          onClick={() => window.location.reload()}
          className="mt-6 rounded-xl bg-violet-600 px-6 py-3 text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!role || verifiedPath !== pathname) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3">
        <Loader2 className="animate-spin text-violet-500"/>
        Verifying workspace access...
      </div>
    );
  }

  if (!allowed.includes(role)) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <ShieldAlert className="mx-auto mb-5 text-red-500" size={48}/>
        <h1 className="text-3xl font-bold">Access Denied</h1>
        <p className="mt-4 opacity-70">
          Your account does not have permission
          to access this workspace.
        </p>
        <Link
          href={getRoleHome(role)}
          className="mt-6 inline-flex rounded-xl bg-violet-600 px-6 py-3 text-white"
        >
          Go to My Dashboard
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
