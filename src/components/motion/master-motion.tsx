"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion, useScroll, useSpring, useReducedMotion } from "motion/react";

export default function MasterMotion({
  children
}: {
  children: ReactNode;
}) {

  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.2
  });

  return (
    <MotionConfig reducedMotion="user">

      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="ss-master-progress"
          style={{ scaleX: progress }}
        />
      )}

      <div
        className="ss-master-ambient"
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
      </div>

      {children}

    </MotionConfig>
  );
}
