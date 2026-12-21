"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";

import {
  Aperture,
  CalendarDays,
  UserRound,
  Compass,
  ArrowUpRight,
  Home
} from "lucide-react";

const navigation = [
  {
    label: "My bookings",
    href: "/my-bookings",
    icon: CalendarDays
  },
  {
    label: "My profile",
    href: "/profile",
    icon: UserRound
  },
  {
    label: "Explore studios",
    href: "/studios",
    icon: Compass
  },
  {
    label: "Homepage",
    href: "/",
    icon: Home
  }
];

export default function CustomerWorkspace({
  children
}: {
  children: ReactNode
}) {

  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <div className="ss-workspace">

      <aside className="ss-workspace-sidebar">

        <Link href="/" className="ss-workspace-brand">
          <Aperture size={28} />
          <span>StudioSpace.</span>
        </Link>

        <p className="ss-workspace-label">
          Creator workspace
        </p>

        <nav aria-label="Customer workspace navigation">

          {navigation.map(item => {
            const Icon = item.icon;
            const active = pathname === item.href;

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

        <div className="ss-workspace-promo">

          <Image
            src="/images/experience/photo.jpg"
            alt=""
            fill
            sizes="260px"
            className="object-cover"
          />

          <div className="ss-workspace-promo-overlay" />

          <div className="relative">

            <p className="text-xs font-semibold uppercase tracking-widest">
              Create something
            </p>

            <h3 className="mt-3 text-2xl font-bold">
              Your next big idea.
            </h3>

            <Link
              href="/studios"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
            >
              Discover studios
              <ArrowUpRight size={16} />
            </Link>

          </div>

        </div>

      </aside>

      <div className="ss-workspace-main">

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.4 }}
          className="ss-workspace-banner"
        >

          <div>
            <p className="ss-workspace-eyebrow">
              Your creative journey
            </p>

            <h2>
              Welcome to your workspace.
            </h2>

            <p className="mt-3 text-sm leading-7 opacity-85">
              Manage your reservations and account,
              and discover your next creative space.
            </p>
          </div>

          <Link
            href="/studios"
            className="ss-workspace-action"
          >
            Find a studio
            <ArrowUpRight size={18} />
          </Link>

        </motion.div>

        <div className="ss-workspace-content">
          {children}
        </div>

      </div>

    </div>
  );
}
