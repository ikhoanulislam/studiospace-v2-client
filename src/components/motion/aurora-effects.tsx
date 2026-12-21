"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const colors: Record<string, string> = {
  "Photography": "#ec4899",
  "Film & Production": "#8b5cf6",
  "Podcast Lounge": "#06b6d4",
  "Music Suite": "#f59e0b",
  "Art Workshop": "#10b981"
};

export default function AuroraEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const observed = new WeakSet<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("aurora-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    const scan = () => {
      document.querySelectorAll(
        "main article, main [data-slot='card'], .ss-visual-card, .ss-saas-tile"
      ).forEach((element) => {
        if (!(element instanceof HTMLElement)) return;
        if (observed.has(element)) return;

        observed.add(element);

        const content = element.textContent || "";

        for (const [category, color] of Object.entries(colors)) {
          if (content.includes(category)) {
            element.style.setProperty("--aurora-accent", color);
            break;
          }
        }

        element.classList.add("aurora-card");
        observer.observe(element);
      });
    };

    scan();

    const mutation = new MutationObserver(scan);

    mutation.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, [pathname]);

  return (
    <div className="aurora-background" aria-hidden="true">
      <div className="aurora-orb aurora-purple" />
      <div className="aurora-orb aurora-pink" />
      <div className="aurora-orb aurora-cyan" />
    </div>
  );
}
