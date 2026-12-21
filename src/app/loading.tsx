export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="mx-auto max-w-7xl space-y-8 px-5 py-10"
    >
      <span className="sr-only">Loading StudioSpace</span>

      <div aria-hidden="true" className="space-y-8">

        <div className="ss-loading-skeleton h-72 rounded-3xl md:h-96" />

        <div className="ss-loading-skeleton h-10 w-2/3 rounded-xl" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="space-y-4 rounded-2xl border p-4"
            >
              <div className="ss-loading-skeleton h-48 rounded-xl" />
              <div className="ss-loading-skeleton h-5 w-3/4 rounded" />
              <div className="ss-loading-skeleton h-4 w-1/2 rounded" />
              <div className="ss-loading-skeleton h-10 rounded-xl" />
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}
