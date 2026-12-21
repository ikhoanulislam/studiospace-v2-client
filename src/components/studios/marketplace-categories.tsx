"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const categories = [
  { name: "Photography", image: "photo", color: "#ec4899" },
  { name: "Film & Production", image: "film", color: "#8b5cf6" },
  { name: "Podcast Lounge", image: "podcast", color: "#06b6d4" },
  { name: "Music Suite", image: "music", color: "#f59e0b" },
  { name: "Art Workshop", image: "art", color: "#10b981" }
];

export default function MarketplaceCategories() {
  const reduced = useReducedMotion();

  return (
    <section className="ss-v4-container py-10">

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-violet-500">
            Find your creative environment
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Explore by category
          </h2>
        </div>

        <Link
          href="/studios"
          className="text-sm font-semibold text-violet-600 dark:text-violet-300"
        >
          All studios
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">

        {categories.map((item, index) => (
          <motion.div
            key={item.name}
            initial={reduced ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduced ? 0 : 0.45,
              delay: reduced ? 0 : index * 0.06
            }}
          >

            <Link
              href={`/studios?category=${encodeURIComponent(item.name)}`}
              className="group relative isolate block aspect-[4/3] overflow-hidden rounded-2xl bg-slate-900 text-white"
            >

              <Image
                src={`/images/experience/${item.image}.jpg`}
                alt=""
                fill
                sizes="(max-width: 640px) 50vw, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transform-none"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              <div
                className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-black"
                style={{ background: item.color }}
              >
                <ArrowUpRight size={18} />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4">

                <div
                  className="mb-2 h-1 w-8 rounded-full"
                  style={{ background: item.color }}
                />

                <h3 className="text-sm font-bold sm:text-base">
                  {item.name}
                </h3>

              </div>

            </Link>

          </motion.div>
        ))}

      </div>

    </section>
  );
}
