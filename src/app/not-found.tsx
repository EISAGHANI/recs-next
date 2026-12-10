import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container mx-auto max-w-3xl px-4 pb-24 pt-40 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">404</p>
      <h1 className="mt-2 text-4xl font-bold text-gray-900">Page not found</h1>
      <p className="mt-4 text-lg text-gray-600">
        Sorry, we couldn&apos;t find the page you were looking for. It may have moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="rounded-full bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700">
          Go home
        </Link>
        <Link href="/services" className="rounded-full border border-gray-300 px-6 py-3 font-semibold text-gray-800 hover:bg-gray-50">
          Our services
        </Link>
        <Link href="/contact" className="rounded-full border border-gray-300 px-6 py-3 font-semibold text-gray-800 hover:bg-gray-50">
          Contact us
        </Link>
      </div>
    </section>
  );
}
