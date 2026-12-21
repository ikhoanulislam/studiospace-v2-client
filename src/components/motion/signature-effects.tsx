"use client";

import { useEffect } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion
} from "motion/react";

export default function SignatureEffects() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (reduced) return;

    const handleMove = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;

      const card = event.target.closest<HTMLElement>(
        ".ss-visual-card, main article, main [data-slot='card']"
      );

      if (!card) return;

      const rect = card.getBoundingClientRect();

      card.style.setProperty(
        "--spot-x",
        `${event.clientX - rect.left}px`
      );

      card.style.setProperty(
        "--spot-y",
        `${event.clientY - rect.top}px`
      );
    };

    document.addEventListener("pointermove", handleMove, {
      passive: true
    });

    return () => {
      document.removeEventListener("pointermove", handleMove);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="ss-signature-progress"
      style={{ scaleX: progress }}
    />
  );
}
