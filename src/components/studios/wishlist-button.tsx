"use client";

import { Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useWishlist } from "@/hooks/use-studio-preferences";
import { toast } from "sonner";

export default function WishlistButton({
  studioId
}: {
  studioId: string;
}) {

  const { ids, toggle } = useWishlist();
  const saved = ids.includes(studioId);
  const reduced = useReducedMotion();

  return (
    <motion.button
      type="button"
      aria-pressed={saved}
      aria-label={
        saved ? "Remove from wishlist" : "Save studio"
      }
      whileTap={reduced ? undefined : { scale: 0.85 }}
      className={`ss-wishlist-button ${
        saved ? "is-saved" : ""
      }`}
      onClick={() => {
        if (!toggle(studioId)) {
          toast.error("Unable to save studio");
          return;
        }

        toast.success(
          saved
            ? "Removed from wishlist"
            : "Studio saved to wishlist"
        );
      }}
    >
      <Heart
        size={20}
        fill={saved ? "currentColor" : "none"}
      />
    </motion.button>
  );
}
