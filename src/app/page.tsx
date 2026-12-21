
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Camera,
  Music2,
  Palette,
  ShieldCheck,
  Headphones,
  Mic2,
  Film,
  CalendarCheck,
  CreditCard,
  CheckCircle2,
} from "lucide-react";

import PremiumHero from "@/components/home/premium-hero";
import FeaturedStudios from "@/components/home/featured-studios";
import EventsPreview from "@/components/home/events-preview";

const categories = [
  { name: "Photography", icon: Camera },
  { name: "Film & Production", icon: Film },
  { name: "Podcast Lounge", icon: Mic2 },
  { name: "Music Suite", icon: Music2 },
  { name: "Art Workshop", icon: Palette },
];

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover Your Space",
    description:
      "Explore a wide range of creative studios. Filter by location, category, and your creative needs.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Choose Your Time",
    description:
      "Find the perfect studio, check its details, and select a date and time that works for you.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Book Your Studio",
    description:
      "Complete your booking request and get ready to bring your creative vision to life.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Create Something Amazing",
    description:
      "Show up, explore your creativity, and make something unforgettable in your chosen space.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#F8F7FB] text-[#201A2D] transition-colors duration-300 dark:bg-[#151220] dark:text-gray-100">

      <PremiumHero />

      {/* Featured Studios */}
      <FeaturedStudios />

      {/* Categories Preview */}
      <section className="mx-auto max-w-[1440px] px-5 pb-20 md:px-10 lg:px-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6941C6]">
              Explore Possibilities
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Find your creative space
            </h2>
          </div>

          <Link
            href="/studios"
            className="flex items-center gap-2 text-sm font-semibold hover:text-[#6941C6]"
          >
            View all spaces <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                href={`/studios?category=${encodeURIComponent(category.name)}`}
                className="group flex flex-col items-start gap-5 rounded-2xl border border-[#E5E0EE] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#6941C6] dark:border-gray-700 dark:bg-[#211C30]"
              >
                <div className="flex flex-col items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDE6FF] text-[#6941C6] transition-colors group-hover:bg-[#6941C6] group-hover:text-white">
                    <Icon size={23} />
                  </div>
                  <span className="font-semibold">{category.name}</span>
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-[#A7A19A] transition-colors group-hover:text-[#6941C6]"
                />
              </Link>
            );
          })}
        </div>
      </section>

      <EventsPreview />
      <section className="mx-auto max-w-[1440px] px-5 pb-20 md:px-10 lg:px-16">
        <div className="grid gap-8 rounded-[2rem] bg-[#211C30] p-8 text-white md:grid-cols-2 md:p-14">
          <div><p className="text-xs font-bold uppercase tracking-[.22em] text-violet-300">Create with confidence</p><h2 className="mt-4 text-4xl font-semibold tracking-tight">More room for your ideas.</h2><p className="mt-4 text-violet-100/80">Review host information, equipment and booking terms before reserving your space.</p></div>
          <div className="grid gap-4"><div className="flex gap-4 rounded-2xl border border-white/15 p-5"><ShieldCheck className="shrink-0 text-violet-300"/><div><h3 className="font-semibold">Host & equipment information</h3><p className="mt-1 text-sm text-violet-100/80">Check studio specifications and safety arrangements with your host.</p></div></div><div className="flex gap-4 rounded-2xl border border-white/15 p-5"><Headphones className="shrink-0 text-violet-300"/><div><h3 className="font-semibold">Creator support</h3><Link href="/contact" className="mt-1 inline-block text-sm underline">Contact the StudioSpace team</Link></div></div></div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 bg-white py-20 transition-colors duration-300 dark:bg-[#211C30] md:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6941C6]">
              Simple & Easy
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">
              How It <span className="text-[#6941C6]">Works</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-[#655F72] dark:text-gray-400">
              Finding and booking your perfect creative space has never been
              easier. Just follow these four simple steps.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group relative rounded-3xl border border-[#E5E0EE] bg-[#F8F7FB] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#6941C6] hover:shadow-xl dark:border-gray-700 dark:bg-[#292339]"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDE6FF] text-[#6941C6] transition-colors group-hover:bg-[#6941C6] group-hover:text-white">
                      <Icon size={25} />
                    </div>
                    <span className="font-serif text-3xl font-bold text-[#E5DCD3] dark:text-gray-500">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#655F72] dark:text-gray-400">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/studios"
              className="inline-flex items-center gap-3 rounded-full bg-[#6941C6] px-8 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#5230A5]"
            >
              Find Your Studio
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
