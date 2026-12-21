
import Link from "next/link";
import { Aperture, ArrowLeft, Search, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#F8F7FB] px-5 py-16">
      <div className="w-full max-w-xl text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EDE6FF] text-[#6941C6]">
          <Aperture size={34} />
        </div>

        <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-[#6941C6]">
          StudioSpace Error
        </p>

        <h1 className="mt-4 font-serif text-8xl font-bold text-[#201A2D] md:text-9xl">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-bold text-[#201A2D] md:text-3xl">
          Oops! This Space Doesn't Exist.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#77716A]">
          The page you are looking for may have been moved, removed, or
          temporarily unavailable. Let's help you find your creative space.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#201A2D] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#6941C6]"
          >
            <Home size={17} />
            Back to Home
          </Link>

          <Link
            href="/studios"
            className="inline-flex items-center gap-2 rounded-full border border-[#D9D3CB] bg-white px-7 py-4 text-sm font-semibold text-[#201A2D] transition hover:border-[#6941C6] hover:text-[#6941C6]"
          >
            <Search size={17} />
            Explore Studios
          </Link>
        </div>

        <Link
          href="/"
          className="mt-9 inline-flex items-center gap-2 text-sm text-[#70697C] transition hover:text-[#6941C6]"
        >
          <ArrowLeft size={15} />
          Return to StudioSpace
        </Link>

      </div>
    </main>
  );
}
