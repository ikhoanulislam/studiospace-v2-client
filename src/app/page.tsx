import Link from "next/link";
import {
  ArrowRight,
  Search,
  CalendarCheck,
  CreditCard,
  CheckCircle2
} from "lucide-react";

import PremiumHero from "@/components/home/premium-hero";
import FeaturedStudios from "@/components/home/featured-studios";
import CreativeExperience from "@/components/visual/creative-experience";
import SaaSFeatures from "@/components/home/saas-features";
import EventsPreview from "@/components/home/events-preview";

const steps = [
  {
    icon: Search,
    title: "Discover",
    description: "Find a creative space that fits your vision.",
    color: "#8b5cf6"
  },
  {
    icon: CalendarCheck,
    title: "Plan",
    description: "Choose your preferred date and session.",
    color: "#06b6d4"
  },
  {
    icon: CreditCard,
    title: "Reserve",
    description: "Review your booking details and submit your request.",
    color: "#ec4899"
  },
  {
    icon: CheckCircle2,
    title: "Create",
    description: "Bring your next creative project to life.",
    color: "#10b981"
  }
];

export default function Home() {
  return (
    <div className="ss-v4-home overflow-hidden">

      <PremiumHero />

      <FeaturedStudios />

      <CreativeExperience />

      <section
        id="how-it-works"
        className="ss-v4-section scroll-mt-24"
      >
        <div className="ss-v4-container">

          <div className="ss-v4-heading">
            <span className="ss-v4-eyebrow">
              Your creative journey
            </span>

            <h2>
              From inspiration to
              <span className="ss-gradient-text block">
                creation.
              </span>
            </h2>

            <p>
              Four simple steps to your next creative session.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.title}
                  className="ss-v4-step"
                >
                  <div className="flex items-center justify-between">

                    <div
                      className="ss-v4-step-icon"
                      style={{
                        color: step.color,
                        backgroundColor: `${step.color}18`
                      }}
                    >
                      <Icon size={26} />
                    </div>

                    <span className="text-sm font-bold opacity-40">
                      0{index + 1}
                    </span>

                  </div>

                  <h3 className="mt-7 text-2xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 opacity-75">
                    {step.description}
                  </p>
                </article>
              );
            })}

          </div>

          <div className="mt-12 text-center">
            <Link
              href="/studios"
              className="ss-v4-primary"
            >
              Explore creative spaces
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      <EventsPreview />

      <SaaSFeatures />

    </div>
  );
}
