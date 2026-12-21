"use client";

import { useEffect, useRef } from "react";
import { MotionConfig, motion } from "motion/react";
import { usePathname } from "next/navigation";

export default function MotionShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ss-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    const observed = new WeakSet<Element>();

    const scan = () => {
      root.querySelectorAll(
        "main section, main article, main [data-slot='card']"
      ).forEach((element) => {
        if (observed.has(element)) return;
        observed.add(element);
        element.classList.add("ss-reveal");
        observer.observe(element);
      });
    };

    scan();

    const mutation = new MutationObserver(scan);
    mutation.observe(root, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutation.disconnect();
      root.querySelectorAll(".ss-reveal").forEach((element) => {
        element.classList.remove("ss-reveal", "ss-visible");
      });
    };
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className="ss-motion-root">
        {children}
        <motion.div
          key={pathname}
          className="ss-route-progress"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.65 }}
          aria-hidden="true"
        />
      </div>
    </MotionConfig>
  );
}
