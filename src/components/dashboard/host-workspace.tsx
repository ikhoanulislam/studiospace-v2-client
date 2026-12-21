"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";

import {
  Aperture,
  LayoutDashboard,
  Building2,
  CalendarDays,
  PlusCircle,
  UserRound,
  ArrowUpRight,
  Compass
} from "lucide-react";

const navigation = [
  {
    label: "Business overview",
    href: "/host/dashboard",
    icon: LayoutDashboard
  },
  {
    label: "My studios",
    href: "/my-listings",
    icon: Building2
  },
  {
    label: "Add new studio",
    href: "/add-studio",
    icon: PlusCircle
  },
  {
    label: "Manage events",
    href: "/host/events",
    icon: CalendarDays
  },
  {
    label: "My profile",
    href: "/profile",
    icon: UserRound
  },
  {
    label: "Marketplace",
    href: "/studios",
    icon: Compass
  }
];

export default function HostWorkspace({
  children
}: {
  children: ReactNode
}) {

  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <div className="ss-workspace ss-host-workspace">

      <aside className="ss-workspace-sidebar">

        <Link href="/" className="ss-workspace-brand">
          <Aperture size={28} />
          <span>StudioSpace.</span>
        </Link>

        <div className="ss-host-business-label">
          BUSINESS WORKSPACE
        </div>

        <p className="ss-workspace-label">
          Management
        </p>

        <nav aria-label="Host workspace navigation">

          {navigation.map(item => {

            const Icon = item.icon;

            const active =
              pathname === item.href ||
              pathname.startsWith(item.href + "/");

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
            src="/images/experience/music.jpg"
            alt=""
            fill
            sizes="260px"
            className="object-cover"
          />

          <div className="ss-workspace-promo-overlay" />

          <div className="relative">

            <p className="text-xs font-bold uppercase tracking-widest">
              Grow your business
            </p>

            <h3 className="mt-3 text-2xl font-bold">
              Turn your space into opportunity.
            </h3>

            <Link
              href="/add-studio"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
            >
              Add a studio
              <ArrowUpRight size={16} />
            </Link>

          </div>

        </div>

      </aside>

      <div className="ss-workspace-main">

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.45 }}
          className="ss-host-banner"
        >

          <div className="ss-host-banner-image">
            <Image
              src="/images/experience/film.jpg"
              alt=""
              fill
              sizes="600px"
              className="object-cover"
            />
          </div>

          <div className="ss-host-banner-overlay" />

          <div className="relative">

            <p className="ss-workspace-eyebrow">
              StudioSpace for business
            </p>

            <h2>
              Build your creative
              <span> business.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-200">
              Manage your spaces, reservations and
              creative events from one connected
              business workspace.
            </p>

            <Link
              href="/add-studio"
              className="ss-workspace-action mt-6"
            >
              <PlusCircle size={18} />
              Add new studio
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
