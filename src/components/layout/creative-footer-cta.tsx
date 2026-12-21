"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const publicPages = [
  "/",
  "/studios",
  "/about",
  "/contact",
  "/events"
];

export default function CreativeFooterCTA() {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  if (!publicPages.includes(pathname)) return null;

  return (
    <section className="ss-footer-cta-wrapper">

      <div className="ss-footer-cta">

        <Image
          src="/images/experience/creator.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />

        <div className="ss-footer-cta-overlay" />

        <motion.div
          className="ss-footer-cta-content"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : 0.65 }}
        >

          <span className="ss-footer-cta-tag">
            Made for creators
          </span>

          <h2>
            Great ideas deserve
            <span> extraordinary spaces.</span>
          </h2>

          <p>
            Find the perfect environment for your next
            photoshoot, recording session, production
            or creative project.
          </p>

          <div className="flex flex-wrap gap-3">

            <Link
              href="/studios"
              className="ss-footer-cta-primary"
            >
              Find your studio
              <ArrowUpRight size={20} />
            </Link>

            <Link
              href="/host/apply"
              className="ss-footer-cta-secondary"
            >
              Become a host
              <ArrowRight size={18} />
            </Link>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
