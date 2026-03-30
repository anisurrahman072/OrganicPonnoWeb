import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist on Organic Ponno.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center bg-surface px-4 py-24">
      <p className="font-display text-sm font-semibold uppercase tracking-wide text-brand-emerald">
        404
      </p>
      <h1 className="mt-2 font-display text-2xl font-semibold text-brand-emerald md:text-3xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-center text-sm leading-relaxed text-foreground/75">
        This URL is not available. Use search or return to the storefront.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-brand-emerald/20 bg-brand-emerald px-6 text-sm font-semibold text-brand-gold outline-none ring-offset-2 ring-offset-surface transition-colors hover:bg-brand-emerald-mid focus-visible:ring-2 focus-visible:ring-brand-gold"
      >
        Back to home
      </Link>
    </div>
  );
}
