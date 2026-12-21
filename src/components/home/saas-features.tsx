"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  CalendarCheck,
  Search,
  ShieldCheck,
  Headphones,
  ArrowUpRight,
  Sparkles
} from "lucide-react";

const features = [
  {
    title: "Discover your next workspace",
    description: "Explore creative studios by category and location.",
    icon: Search,
    href: "/studios",
    label: "Explore studios",
    tone: "violet",
    wide: true
  },
  {
    title: "Flexible booking",
    description: "Choose the studio and schedule that work for you.",
    icon: CalendarCheck,
    href: "/studios",
    label: "Find a space",
    tone: "blue"
  },
  {
    title: "Book with confidence",
    description: "Review studio information and booking terms.",
    icon: ShieldCheck,
    href: "/studios",
    label: "View studios",
    tone: "green"
  },
  {
    title: "Creator support",
    description: "Connect with our team when you need assistance.",
    icon: Headphones,
    href: "/contact",
    label: "Contact us",
    tone: "rose",
    wide: true
  }
];

export default function SaaSFeatures() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 lg:px-16">

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mb-14 max-w-3xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/40 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-600 dark:text-violet-300">
          <Sparkles size={14} />
          Built for modern creators
        </span>

        <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
          Your creativity.
          <span className="ss-gradient-text block">
            One powerful platform.
          </span>
        </h2>

        <p className="mt-5 text-base leading-7 opacity-70">
          Discover spaces, plan your sessions and bring
          your next creative project to life.
        </p>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .55, delay: index * .1 }}
              whileHover={{ y: -5 }}
              className={`ss-saas-tile ss-tone-${feature.tone} ${feature.wide ? "md:col-span-2" : ""}`}
            >
              <div className="ss-saas-icon">
                <Icon size={27} />
              </div>

              <h3 className="mt-8 text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 opacity-70">
                {feature.description}
              </p>

              <Link
                href={feature.href}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold"
              >
                {feature.label}
                <ArrowUpRight size={17} />
              </Link>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="ss-saas-cta mt-8 overflow-hidden rounded-[32px] p-8 text-white md:p-16"
      >
        <p className="text-xs font-bold uppercase tracking-[.25em] text-violet-200">
          StudioSpace for hosts
        </p>

        <h2 className="mt-5 max-w-2xl text-4xl font-bold md:text-6xl">
          Your space.
          Your next opportunity.
        </h2>

        <p className="mt-5 max-w-lg text-white/75">
          List your creative studio and connect with
          photographers, filmmakers and creators.
        </p>

        <Link
          href="/host/apply"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-violet-950"
        >
          Become a host
          <ArrowUpRight size={18} />
        </Link>
      </motion.div>
    </section>
  );
}
