import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function NotFound() {
  return (
    <div className="bg-white rounded-b-[2rem] md:rounded-b-[2.75rem] overflow-x-hidden">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-sm font-mono font-semibold text-[#c6410e]">404</p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111]">
          Page not found
        </h1>
        <p className="mt-4 text-base text-neutral-600">
          The page you are looking for does not exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[#111111] px-6 py-3 text-sm font-medium text-white hover:bg-[#c6410e] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#f5f5f6] border border-neutral-200 px-6 py-3 text-sm font-medium text-[#111111] hover:bg-neutral-200/70 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
