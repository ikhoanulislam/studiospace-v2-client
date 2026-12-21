"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useReducedMotion
} from "motion/react";

import {
  ArrowUpRight,
  ArrowRight,
  Search,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause
} from "lucide-react";

const slides = [
  {
    category: "Photography",
    title: "Capture the",
    highlight: "extraordinary.",
    description: "Discover inspiring photography spaces for your next creative vision.",
    image: "photo",
    color: "#ec4899"
  },
  {
    category: "Music Suite",
    title: "Make your",
    highlight: "sound heard.",
    description: "Find recording environments for musicians, producers and artists.",
    image: "music",
    color: "#f59e0b"
  },
  {
    category: "Podcast Lounge",
    title: "Give ideas",
    highlight: "a voice.",
    description: "Discover creative recording spaces for meaningful conversations.",
    image: "podcast",
    color: "#06b6d4"
  },
  {
    category: "Film & Production",
    title: "Bring stories",
    highlight: "to life.",
    description: "Explore production spaces for filmmakers and visual storytellers.",
    image: "film",
    color: "#a78bfa"
  },
  {
    category: "Art Workshop",
    title: "Create without",
    highlight: "limits.",
    description: "Find inspiring workshops for your next artistic project.",
    image: "art",
    color: "#34d399"
  }
];

export default function PremiumHero() {
  const router = useRouter();
  const reduced = useReducedMotion();

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const slide = slides[index];

  useEffect(() => {
    if (!playing || reduced) return;

    const timer = window.setInterval(() => {
      setIndex(i => (i + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [playing, reduced]);

  function changeSlide(direction: number) {
    setIndex(i =>
      (i + direction + slides.length) % slides.length
    );
  }

  return (
    <section className="ss-cinema-wrapper">

      <div
        className="ss-cinema-hero"
        aria-label="Explore creative studio categories"
        aria-roledescription="carousel"
      >

        <AnimatePresence initial={false}>
          <motion.div
            key={slide.image}
            className="ss-cinema-background"
            initial={{ opacity: reduced ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.8 }}
          >
            <Image
              src={`/images/experience/${slide.image}.jpg`}
              alt={`${slide.category} inspiration`}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="ss-cinema-overlay" />

        <div
          className="ss-cinema-glow"
          style={{ background: slide.color }}
        />

        <div className="ss-cinema-content">

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.category}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: reduced ? 0 : 0.45 }}
              aria-live={playing ? "off" : "polite"}
            >

              <div className="ss-cinema-tag">
                <span style={{ background: slide.color }} />
                Spaces for creators
              </div>

              <h1 className="ss-cinema-title">
                {slide.title}
                <span style={{ color: slide.color }}>
                  {slide.highlight}
                </span>
              </h1>

              <p className="ss-cinema-description">
                {slide.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  href={`/studios?category=${encodeURIComponent(slide.category)}`}
                  className="ss-cinema-primary"
                >
                  Explore {slide.category}
                  <ArrowUpRight size={20} />
                </Link>

                <Link
                  href="/host/apply"
                  className="ss-cinema-secondary"
                >
                  Become a host
                  <ArrowRight size={18} />
                </Link>

              </div>

            </motion.div>
          </AnimatePresence>

        </div>

        <div className="ss-cinema-bottom">

          <div className="ss-cinema-thumbnails">

            {slides.map((item, i) => (
              <button
                key={item.category}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${item.category}`}
                aria-pressed={index === i}
                className={`ss-cinema-thumb ${index === i ? "active" : ""}`}
              >
                <Image
                  src={`/images/experience/${item.image}.jpg`}
                  alt=""
                  fill
                  sizes="110px"
                  className="object-cover"
                />

                <span>{item.category}</span>
              </button>
            ))}

          </div>

          <div className="ss-cinema-controls">

            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => changeSlide(-1)}
            >
              <ChevronLeft size={20} />
            </button>

            {!reduced && (
              <button
                type="button"
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                onClick={() => setPlaying(v => !v)}
              >
                {playing ? <Pause size={18} /> : <Play size={18} />}
              </button>
            )}

            <button
              type="button"
              aria-label="Next slide"
              onClick={() => changeSlide(1)}
            >
              <ChevronRight size={20} />
            </button>

          </div>

        </div>

      </div>

      <form
        className="ss-cinema-search"
        onSubmit={e => {
          e.preventDefault();

          const params = new URLSearchParams();

          if (search.trim()) params.set("q", search.trim());
          if (category) params.set("category", category);

          router.push(`/studios?${params.toString()}`);
        }}
      >

        <label className="ss-cinema-field">

          <MapPin size={23} className="text-violet-500" />

          <div className="min-w-0 flex-1">
            <span>Location or studio</span>

            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Where do you want to create?"
            />
          </div>

        </label>

        <label className="ss-cinema-field">

          <Search size={23} className="text-pink-500" />

          <div className="min-w-0 flex-1">

            <span>Creative category</span>

            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option value="">All creative spaces</option>

              {slides.map(item => (
                <option key={item.category}>
                  {item.category}
                </option>
              ))}
            </select>

          </div>

        </label>

        <button type="submit" className="ss-cinema-search-button">
          <Search size={20} />
          Find my studio
        </button>

      </form>

    </section>
  );
}
