"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  Aperture,
  Music2,
  Mic,
  Film,
  ArrowUpRight
} from "lucide-react";

type Props = {
  variant: "login" | "signup";
};

const categories = [
  { icon: Aperture, name: "Photography", color: "#f9a8d4" },
  { icon: Music2, name: "Music", color: "#fcd34d" },
  { icon: Mic, name: "Podcast", color: "#67e8f9" },
  { icon: Film, name: "Production", color: "#c4b5fd" }
];

export default function AuthVisual({ variant }: Props) {
  const reduced = useReducedMotion();
  const signup = variant === "signup";

  return (
    <aside className="ss-auth-visual">

      <Image
        src={signup
          ? "/images/experience/creator.jpg"
          : "/images/experience/music.jpg"}
        alt=""
        fill
        sizes="50vw"
        className="ss-auth-image object-cover"
      />

      <div className="ss-auth-overlay" />

      <div className="ss-auth-orb" />

      <Link href="/" className="ss-auth-brand">
        <Aperture size={30} />
        StudioSpace<span>.</span>
      </Link>

      <motion.div
        className="ss-auth-story"
        initial={reduced ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.65 }}
      >

        <span className="ss-auth-label">
          Your creative universe
        </span>

        <h2>
          {signup ? "Your next big idea" : "Welcome back,"}

          <span>
            {signup ? "starts here." : "creator."}
          </span>
        </h2>

        <p>
          Discover inspiring spaces, plan your next
          creative session and bring extraordinary
          ideas to life.
        </p>

        <div className="ss-auth-categories">

          {categories.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.name}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.4,
                  delay: reduced ? 0 : index * 0.1
                }}
                className="ss-auth-category"
              >
                <Icon size={20} style={{ color: item.color }} />
                <span>{item.name}</span>
              </motion.div>
            );
          })}

        </div>

        <Link href="/studios" className="ss-auth-explore">
          Explore creative spaces
          <ArrowUpRight size={18} />
        </Link>

      </motion.div>

      <div className="ss-auth-caption">
        Imagine. Discover. Create.
      </div>

    </aside>
  );
}
