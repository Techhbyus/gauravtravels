import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen">

      <img
        src="/hero.jpg"
        className="absolute inset-0 h-full w-full object-cover"
        alt="Travel"
      />

      <div className="absolute inset-0 bg-black/55"/>

      <div className="relative z-10 flex h-full items-center">

        <div className="mx-auto max-w-7xl px-6">

          <span className="rounded-full bg-white/20 px-5 py-2 text-white backdrop-blur">
            Explore • Discover • Travel
          </span>

          <h1 className="mt-6 max-w-3xl text-6xl font-bold text-white">
            Your Next Journey Begins Here
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-gray-200">
            Discover breathtaking destinations, curated holiday packages,
            and unforgettable travel experiences tailored just for you.
          </p>

          <div className="mt-10 flex gap-4">

            <Link
              href="/packages"
              className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700"
            >
              Explore Packages
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-white px-8 py-4 font-semibold text-white hover:bg-white hover:text-black"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}