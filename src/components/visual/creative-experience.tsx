"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const collection = [
  {
    name: "Photography",
    image: "photo",
    color: "#ec4899",
    caption: "Capture something extraordinary."
  },
  {
    name: "Music Suite",
    image: "music",
    color: "#f59e0b",
    caption: "Bring your sound to life."
  },
  {
    name: "Podcast Lounge",
    image: "podcast",
    color: "#06b6d4",
    caption: "Give your ideas a voice."
  },
  {
    name: "Film & Production",
    image: "film",
    color: "#8b5cf6",
    caption: "Create your next masterpiece."
  },
  {
    name: "Art Workshop",
    image: "art",
    color: "#10b981",
    caption: "Make imagination tangible."
  }
];

export function StudioCollage() {
  const reduced = useReducedMotion();

  return (
    <div
      className="ss-collage"
      aria-label="Creative studio inspiration"
    >
      {["music", "photo", "podcast"].map((image, i) => (
        <motion.div
          key={image}
          className={`ss-collage-image ss-collage-${i}`}
          initial={reduced ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : i * 0.15 }}
        >
          <Image
            src={`/images/experience/${image}.jpg`}
            alt={`${image} creative space inspiration`}
            fill
            sizes="(max-width: 768px) 90vw, 30vw"
            className="object-cover"
          />
        </motion.div>
      ))}

      <div className="ss-collage-label">
        <span>Creative spaces</span>
        <strong>Made for your vision.</strong>
      </div>
    </div>
  );
}

export default function CreativeExperience() {
  const reduced = useReducedMotion();

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 lg:px-16">

      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-[.25em] text-violet-500">
          The creative collection
        </p>

        <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
          Imagine what you
          <span className="ss-gradient-text block">
            could create here.
          </span>
        </h2>

        <p className="mt-4 max-w-xl opacity-75">
          Explore spaces designed around your creative ambitions.
        </p>
      </div>

      <div className="ss-experience-grid">

        {collection.map((item, index) => (
          <motion.div
            key={item.name}
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduced ? 0 : 0.65,
              delay: reduced ? 0 : index * 0.08
            }}
            whileHover={reduced ? undefined : { y: -6 }}
            className={`ss-experience-item ss-experience-${index}`}
          >
            <Link
              href={`/studios?category=${encodeURIComponent(item.name)}`}
              className="ss-experience-link"
            >
              <Image
                src={`/images/experience/${item.image}.jpg`}
                alt={`${item.name} inspiration`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="ss-experience-photo object-cover"
              />

              <div className="ss-experience-overlay" />

              <div
                className="ss-experience-arrow"
                style={{ backgroundColor: item.color }}
              >
                <ArrowUpRight size={22} />
              </div>

              <div className="ss-experience-copy">
                <span
                  className="mb-4 block h-1 w-12 rounded-full"
                  style={{ backgroundColor: item.color }}
                />

                <h3 className="text-2xl font-bold md:text-3xl">
                  {item.name}
                </h3>

                <p className="mt-2 text-sm text-white/85">
                  {item.caption}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}

      </div>

      <div className="ss-visual-booking mt-12">

        <Image
          src="/images/experience/creator.jpg"
          alt="Photography and creative production inspiration"
          fill
          sizes="100vw"
          className="object-cover"
        />

        <div className="ss-visual-booking-overlay" />

        <div className="relative z-10 max-w-xl">

          <p className="text-xs font-bold uppercase tracking-[.25em] text-cyan-200">
            Your next creative chapter
          </p>

          <h2 className="mt-5 text-4xl font-bold md:text-6xl">
            Great ideas deserve great spaces.
          </h2>

          <p className="mt-5 text-white/80">
            Find a space that fits your vision, equipment needs and budget.
          </p>

          <Link
            href="/studios"
            className="ss-booking-button"
          >
            Find your studio
            <ArrowUpRight size={20} />
          </Link>

        </div>

      </div>

      <p className="mt-3 text-xs opacity-60">
        Inspirational imagery. Check individual listings for actual studio photos.
      </p>

    </section>
  );
}
