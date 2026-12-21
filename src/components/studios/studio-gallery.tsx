"use client";

import { useRef, useState } from "react";
import { Camera, Maximize2, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function StudioGallery({
  image,
  name
}: {
  image?: string;
  name: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();

  const validImage =
    image && /^(https?:\/\/|\/(?!\/))/.test(image);

  if (!validImage || failed) {
    return (
      <div className="ss-gallery-placeholder">
        <Camera size={48} />
        <h2>Studio photos unavailable</h2>
        <p>Contact the host for more information.</p>
      </div>
    );
  }

  return (
    <>
      <motion.div
        className="ss-studio-gallery"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.6 }}
      >
        <img
          src={image}
          alt={`${name} studio`}
          onError={() => setFailed(true)}
          fetchPriority="high"
        />

        <div className="ss-gallery-overlay" />

        <div className="ss-gallery-caption">
          <span>EXPLORE THE SPACE</span>
          <h2>{name}</h2>
        </div>

        <button
          type="button"
          className="ss-gallery-expand"
          onClick={() => dialog.current?.showModal()}
        >
          <Maximize2 size={18} />
          View photo
        </button>
      </motion.div>

      <dialog
        ref={dialog}
        className="ss-gallery-dialog"
        aria-label={`${name} photo viewer`}
        onClick={event => {
          if (event.target === event.currentTarget) {
            dialog.current?.close();
          }
        }}
      >
        <button
          type="button"
          aria-label="Close photo viewer"
          className="ss-gallery-close"
          onClick={() => dialog.current?.close()}
          autoFocus
        >
          <X size={24} />
        </button>

        <img src={image} alt={`${name} studio`} />
      </dialog>
    </>
  );
}
