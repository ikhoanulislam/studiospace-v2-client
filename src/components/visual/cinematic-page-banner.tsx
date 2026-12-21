"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronRight } from "lucide-react";

type Props = {
  variant: "about" | "contact" | "events";
};

const content = {
  about: {
    label: "Our story",
    title: "Creativity needs",
    highlight: "room to grow.",
    description: "Connecting creative minds with inspiring spaces where extraordinary ideas come to life.",
    image: "creator",
    color: "#c4b5fd",
    action: "Explore our spaces",
    href: "/studios",
    page: "About"
  },
  contact: {
    label: "We are here to help",
    title: "Great things start",
    highlight: "with a conversation.",
    description: "Have questions about a studio, booking or hosting? Get in touch with our team.",
    image: "podcast",
    color: "#67e8f9",
    action: "Explore studios",
    href: "/studios",
    page: "Contact"
  },
  events: {
    label: "The creative community",
    title: "Meet. Learn.",
    highlight: "Create together.",
    description: "Discover workshops, creative gatherings and opportunities to connect with other creators.",
    image: "workshop",
    color: "#f9a8d4",
    action: "Discover creative spaces",
    href: "/studios",
    page: "Events"
  }
};

export default function CinematicPageBanner({ variant }: Props) {
  const item = content[variant];
  const reduced = useReducedMotion();

  return (
    <section className="ss-story-wrapper">

      <div className="ss-story-hero">

        <Image
          src={`/images/experience/${item.image}.jpg`}
          alt=""
          fill
          sizes="100vw"
          className="ss-story-image object-cover"
        />

        <div className="ss-story-overlay" />

        <div
          className="ss-story-glow"
          style={{ background: item.color }}
        />

        <motion.div
          className="ss-story-content"
          initial={reduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.65 }}
        >

          <nav
            aria-label="Breadcrumb"
            className="ss-story-breadcrumb"
          >
            <Link href="/">Home</Link>
            <ChevronRight size={14} />
            <span aria-current="page">{item.page}</span>
          </nav>

          <span className="ss-story-label">
            {item.label}
          </span>

          <p className="ss-story-title">
            {item.title}
            <span style={{ color: item.color }}>
              {item.highlight}
            </span>
          </p>

          <p className="ss-story-description">
            {item.description}
          </p>

          <Link
            href={item.href}
            className="ss-story-button"
          >
            {item.action}
            <ArrowUpRight size={20} />
          </Link>

        </motion.div>

      </div>

    </section>
  );
}
