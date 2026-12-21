"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Heart, History, ArrowUpRight,
  MapPin, Star, Camera, GitCompare
} from "lucide-react";
import {
  useWishlist,
  useRecentlyViewed
} from "@/hooks/use-studio-preferences";
import WishlistButton from "@/components/studios/wishlist-button";
import { motion, useReducedMotion } from "motion/react";

type Studio = {
  id: string;
  name: string;
  category: string;
  location: string;
  price: number;
  rating?: number;
  image?: string;
  capacity?: number;
  amenities?: string[];
};

export default function WishlistPage() {

  const { ids } = useWishlist();
  const { ids: recentIds } = useRecentlyViewed();

  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [comparison, setComparison] = useState<string[]>([]);

  const reduced = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError("");

      try {
        const base = process.env.NEXT_PUBLIC_API_URL;

        if (!base) {
          throw new Error("API configuration missing");
        }

        const response = await fetch(
          `${base}/api/studios`,
          {
            cache: "no-store",
            signal: controller.signal
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load studios");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Invalid API response");
        }

        setStudios(result.data);

      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load your studio collection.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => controller.abort();
  }, [retry]);

  const saved = studios.filter(
    studio => ids.includes(studio.id)
  );

  const recent = recentIds
    .map(id => studios.find(studio => studio.id === id))
    .filter((studio): studio is Studio => Boolean(studio));

  const preferredCategories = new Set(
    [...saved, ...recent].map(studio => studio.category)
  );

  const recommendations = studios.filter(
    studio =>
      preferredCategories.has(studio.category) &&
      !ids.includes(studio.id) &&
      !recentIds.includes(studio.id)
  ).slice(0, 6);

  const compared = studios.filter(
    studio => comparison.includes(studio.id)
  );

  function toggleCompare(id: string) {
    setComparison(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : current.length < 3
          ? [...current, id]
          : current
    );
  }

  function renderStudio(studio: Studio) {
    const validImage = studio.image &&
      /^(https?:\/\/|\/(?!\/))/.test(studio.image);

    return (
      <motion.article
        key={studio.id}
        className="ss-collection-card"
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.35 }}
      >
        <div className="ss-collection-image">

          <Camera size={36} aria-hidden="true" />

          {validImage && (
            <img
              src={studio.image}
              alt={studio.name}
              loading="lazy"
              onError={event => {
                event.currentTarget.style.display = "none";
              }}
            />
          )}

          <span className="ss-collection-category">
            {studio.category}
          </span>

          <div className="ss-collection-heart">
            <WishlistButton studioId={studio.id} />
          </div>

        </div>

        <div className="ss-collection-content">

          <h3>{studio.name}</h3>

          <p className="ss-collection-meta">
            <MapPin size={15} />
            {studio.location}
          </p>

          <p className="ss-collection-meta">
            <Star size={15} />
            {studio.rating || "New"}
          </p>

          <div className="ss-collection-price">
            <strong>${studio.price}/hr</strong>

            <Link href={`/studios/${studio.id}`}>
              View studio
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <label className="ss-compare-control">
            <input
              type="checkbox"
              checked={comparison.includes(studio.id)}
              disabled={
                comparison.length >= 3 &&
                !comparison.includes(studio.id)
              }
              onChange={() => toggleCompare(studio.id)}
            />
            Compare studio
          </label>

        </div>
      </motion.article>
    );
  }

  return (
    <div className="ss-collection-page">

      <section className="ss-collection-hero">
        <span>YOUR CREATIVE COLLECTION</span>
        <h1>Spaces you love.</h1>

        <p>
          Save inspiring studios and plan your next
          creative project.
        </p>

        <div className="ss-collection-stat">
          <Heart size={24} />
          {loading || error
            ? "Your wishlist"
            : `${saved.length} saved studios`}
        </div>
      </section>

      {loading ? (
        <p role="status" className="ss-collection-empty">
          Loading your creative collection...
        </p>
      ) : error ? (
        <div className="ss-collection-empty" role="alert">
          <h2>{error}</h2>
          <button onClick={() => setRetry(n => n + 1)}>
            Try again
          </button>
        </div>
      ) : (
        <>
          <section className="ss-collection-section">
            <h2><Heart size={24} /> Your wishlist</h2>

            {saved.length ? (
              <div className="ss-collection-grid">
                {saved.map(renderStudio)}
              </div>
            ) : (
              <div className="ss-collection-empty">
                <Heart size={44} />
                <h3>No saved studios available</h3>
                <p>Explore studios and save your favourites.</p>
                <Link href="/studios">Explore studios</Link>
              </div>
            )}
          </section>

          {recent.length > 0 && (
            <section className="ss-collection-section">
              <h2><History size={24} /> Recently viewed</h2>
              <div className="ss-collection-grid">
                {recent.map(renderStudio)}
              </div>
            </section>
          )}

          {recommendations.length > 0 && (
            <section className="ss-collection-section">
              <h2>More spaces you may like</h2>
              <div className="ss-collection-grid">
                {recommendations.map(renderStudio)}
              </div>
            </section>
          )}

          {compared.length >= 2 && (
            <section className="ss-collection-section">
              <h2>
                <GitCompare size={24} />
                Studio comparison
              </h2>

              <div className="ss-comparison-table">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Feature</th>
                      {compared.map(studio => (
                        <th scope="col" key={studio.id}>
                          {studio.name}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {[
                      {
                        label: "Hourly price",
                        value: (s: Studio) => `$${s.price}`
                      },
                      {
                        label: "Category",
                        value: (s: Studio) => s.category
                      },
                      {
                        label: "Location",
                        value: (s: Studio) => s.location
                      },
                      {
                        label: "Rating",
                        value: (s: Studio) => s.rating || "New"
                      },
                      {
                        label: "Capacity",
                        value: (s: Studio) => s.capacity ?? "Not listed"
                      },
                      {
                        label: "Amenities",
                        value: (s: Studio) =>
                          s.amenities?.join(", ") || "Not listed"
                      }
                    ].map(row => (
                      <tr key={row.label}>
                        <th scope="row">{row.label}</th>
                        {compared.map(studio => (
                          <td key={studio.id}>
                            {row.value(studio)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                className="ss-clear-comparison"
                onClick={() => setComparison([])}
              >
                Clear comparison
              </button>
            </section>
          )}
        </>
      )}
    </div>
  );
}
