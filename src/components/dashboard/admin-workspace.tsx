"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import {
  Aperture,
  ShieldCheck,
  LayoutDashboard,
  Building2,
  CalendarDays,
  UserRound,
  ArrowUpRight,
  Home,
  LockKeyhole
} from "lucide-react";

const navigation = [
  {
    label: "Admin overview",
    href: "/admin",
    icon: LayoutDashboard
  },
  {
    label: "View marketplace",
    href: "/studios",
    icon: Building2
  },
  {
    label: "View events",
    href: "/events",
    icon: CalendarDays
  },
  {
    label: "My profile",
    href: "/profile",
    icon: UserRound
  },
  {
    label: "Homepage",
    href: "/",
    icon: Home
  }
];

export default function AdminWorkspace({
  children
}: {
  children: ReactNode
}) {

  const reduced = useReducedMotion();

  return (
    <div className="ss-workspace ss-admin-workspace">

      <aside className="ss-workspace-sidebar">

        <Link href="/" className="ss-workspace-brand">
          <Aperture size={28} />
          <span>StudioSpace.</span>
        </Link>

        <div className="ss-admin-label">
          <ShieldCheck size={15} />
          ADMIN WORKSPACE
        </div>

        <p className="ss-workspace-label">
          Platform navigation
        </p>

        <nav aria-label="Admin workspace navigation">

          {navigation.map(item => {

            const Icon = item.icon;
            const active = item.href === "/admin";

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`ss-workspace-link ${active ? "active" : ""}`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}

        </nav>

        <div className="ss-admin-sidebar-note">

          <LockKeyhole size={22} />

          <h3 className="mt-3 font-semibold">
            Administrative workspace
          </h3>

          <p className="mt-2 text-xs leading-6 opacity-80">
            Manage platform operations responsibly
            and protect customer information.
          </p>

        </div>

      </aside>

      <div className="ss-workspace-main">

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.45 }}
          className="ss-admin-banner"
        >

          <div className="ss-admin-banner-image">

            <Image
              src="/images/experience/film.jpg"
              alt=""
              fill
              sizes="600px"
              className="object-cover"
            />

          </div>

          <div className="ss-admin-banner-overlay" />

          <div className="relative">

            <div className="ss-admin-banner-tag">
              <ShieldCheck size={16} />
              PLATFORM MANAGEMENT
            </div>

            <h2>
              Admin
              <span> command center.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-200">
              Manage marketplace operations,
              monitor platform activity and support
              the StudioSpace creative community.
            </p>

            <Link
              href="/studios"
              className="ss-workspace-action mt-6"
            >
              View marketplace
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </motion.div>

        <div className="ss-workspace-content">
          {children}
        </div>

      </div>

    </div>
  );
}
