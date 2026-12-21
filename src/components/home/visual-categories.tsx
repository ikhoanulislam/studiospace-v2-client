"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Camera, Film, Mic2, Music2, Palette } from "lucide-react";

const categories = [
  { name: "Photography", image: "photography", icon: Camera, text: "Capture your vision", color: "#F472B6" },
  { name: "Film & Production", image: "film", icon: Film, text: "Bring stories to life", color: "#A78BFA" },
  { name: "Podcast Lounge", image: "podcast", icon: Mic2, text: "Make your voice heard", color: "#38BDF8" },
  { name: "Music Suite", image: "music", icon: Music2, text: "Find your sound", color: "#FBBF24" },
  { name: "Art Workshop", image: "art", icon: Palette, text: "Create without limits", color: "#34D399" },
];

export default function VisualCategories() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <p className="text-xs font-bold uppercase tracking-[.3em] text-violet-500">
          Explore your possibilities
        </p>
        <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
          Space for every{" "}
          <span className="ss-gradient-text">kind of creator.</span>
        </h2>
        <p className="mt-4 max-w-xl opacity-70">
          Find inspiring spaces built for your next creative project.
        </p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {categories.map((category, i) => {
          const Icon = category.icon;

          return (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.09 }}
              whileHover={{ y: -6 }}
              className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <Link
                href={`/studios?category=${encodeURIComponent(category.name)}`}
                className="ss-visual-card group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#100C1C] p-7 text-white"
              >
                <Image
                  src={`/images/studios/${category.image}.jpg`}
                  alt={`${category.name} creative inspiration`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/10" />

                <div className="absolute right-5 top-5 rounded-full border border-white/30 bg-black/20 p-3 backdrop-blur-xl transition-transform group-hover:rotate-12">
                  <ArrowUpRight size={22} />
                </div>

                <div className="relative z-10">
                  <Icon
                    size={30}
                    style={{ color: category.color }}
                    className="mb-4"
                  />
                  <h3 className="text-2xl font-bold md:text-3xl">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm text-white/80">
                    {category.text}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
