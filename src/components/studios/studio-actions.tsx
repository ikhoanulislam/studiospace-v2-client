"use client";

import { useEffect } from "react";
import { Share2 } from "lucide-react";
import { useRecentlyViewed } from "@/hooks/use-studio-preferences";
import { toast } from "sonner";

export default function StudioActions({
  studioId,
  name
}: {
  studioId: string;
  name: string;
}) {

  const { remember } = useRecentlyViewed();

  useEffect(() => {
    remember(studioId);
  }, [studioId]);

  async function shareStudio() {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: name,
          url
        });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Studio link copied");
      }
    } catch (error) {
      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) return;

      toast.error("Unable to share studio");
    }
  }

  return (
    <button
      type="button"
      className="ss-share-button"
      onClick={shareStudio}
    >
      <Share2 size={17} />
      Share studio
    </button>
  );
}
