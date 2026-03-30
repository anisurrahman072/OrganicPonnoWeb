import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getSiteUrl, siteConfig } from "@/lib/site-config";

const siteOrigin = getSiteUrl().toString().replace(/\/$/, "");

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "en-BD": `${siteOrigin}/`,
      "bn-BD": `${siteOrigin}/`,
      "x-default": `${siteOrigin}/`,
    },
  },
  openGraph: {
    url: `${siteOrigin}/`,
    title: siteConfig.titleDefault,
    description: siteConfig.description,
    locale: "bn_BD",
  },
};

const categories = [
  {
    title: "তাজা সবজি ও ফল",
    blurb: "প্রমাণিত বিক্রেতাদের তালিকা থেকে বেছে নিন",
  },
  {
    title: "শস্য ও নিত্যপ্রয়োজনীয়",
    blurb: "খাদ্যশস্য ও প্রয়োজনীয় পণ্য এক জায়গায়",
  },
  {
    title: "রান্নাঘর, তেল ও মসলা",
    blurb: "রান্নার মান ও স্বাদ—বিশ্বস্ত উৎস থেকে",
  },
  {
    title: "দুগ্ধজাত ও ডিম",
    blurb: "খাঁটি ও তাজা—সরাসরি খামার থেকে",
  },
  {
    title: "মধু ও প্রাকৃতিক পণ্য",
    blurb: "বন থেকে আপনার দরজায়",
  },
  {
    title: "শুকনো ফল ও বাদাম",
    blurb: "পুষ্টিকর স্ন্যাকস, সতেজতা নিশ্চিত",
  },
];

const trustPoints = [
  {
    label: "প্রমাণিত বিক্রেতা",
    detail: "প্রতিটি বিক্রেতা যাচাই করা ও নিবন্ধিত",
  },
  {
    label: "সরাসরি উৎপাদন লাইন",
    detail: "মধ্যস্থতাকারী ছাড়া সরাসরি কৃষকের কাছ থেকে",
  },
  {
    label: "দেশজুড়ে ডেলিভারি",
    detail: "সারা বাংলাদেশে নিরাপদ হোম ডেলিভারি",
  },
  {
    label: "নিরাপদ পেমেন্ট",
    detail: "ক্যাশ অন ডেলিভারি ও স্থানীয় পেমেন্ট গেটওয়ে",
  },
];

const stats = [
  { number: "৫০০+", label: "প্রমাণিত বিক্রেতা" },
  { number: "১০,০০০+", label: "সন্তুষ্ট গ্রাহক" },
  { number: "৬৪", label: "জেলায় ডেলিভারি" },
  { number: "১,২০০+", label: "অর্গানিক পণ্য" },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-surface">

      {/* ── HEADER ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-brand-gold/20 bg-brand-emerald shadow-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:gap-6">
          {/* Logo + mobile nav */}
          <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-start">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-md outline-none ring-offset-2 ring-offset-brand-emerald transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <Image
                src="/brand/organic-ponno-logo.png"
                alt="অর্গানিক পন্য লোগো"
                width={160}
                height={160}
                className="h-14 w-auto object-contain"
                priority
              />
            </Link>
            <nav className="flex items-center gap-1 sm:hidden" aria-label="অ্যাকাউন্ট">
              <Link href="/account" className="min-h-11 min-w-11 rounded-md px-3 py-2 text-sm font-semibold text-brand-gold outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald">
                অ্যাকাউন্ট
              </Link>
              <Link href="/cart" className="min-h-11 min-w-11 rounded-md px-3 py-2 text-sm font-semibold text-brand-gold outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald">
                কার্ট
              </Link>
            </nav>
          </div>

          {/* Search */}
          <form
            className="flex h-11 w-full min-w-0 flex-1 items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-emerald-deep/50 px-1 pl-4 sm:max-w-xl"
            role="search"
            action="/search"
            method="get"
          >
            <label htmlFor="q" className="sr-only">পণ্য অনুসন্ধান</label>
            <input
              id="q"
              name="q"
              type="search"
              placeholder="অর্গানিক পণ্য খুঁজুন…"
              className="min-w-0 flex-1 bg-transparent text-sm font-medium text-brand-gold placeholder:text-brand-gold/50 outline-none"
              autoComplete="off"
            />
            <button
              type="submit"
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-brand-gold px-4 text-sm font-bold text-brand-emerald outline-none transition-all hover:bg-white focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald"
            >
              খুঁজুন
            </button>
          </form>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 sm:flex" aria-label="নেভিগেশন">
            <Link href="/shop" className="min-h-11 rounded-md px-3 py-2 text-sm font-semibold text-brand-gold/80 outline-none transition-colors hover:text-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald">
              দোকান
            </Link>
            <Link href="/account" className="min-h-11 rounded-md px-3 py-2 text-sm font-semibold text-brand-gold/80 outline-none transition-colors hover:text-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald">
              অ্যাকাউন্ট
            </Link>
            <Link href="/cart" className="inline-flex min-h-11 items-center rounded-full border border-brand-gold/40 px-5 py-2 text-sm font-bold text-brand-gold outline-none transition-all hover:border-brand-gold hover:bg-brand-gold/10 focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald">
              কার্ট
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex flex-1 flex-col">

        {/* ── HERO ────────────────────────────────────────────
            Using CSS background-image for reliable rendering.
            Next.js Image fill had positioning issues in this context.
        ───────────────────────────────────────────────────── */}
        <section
          aria-labelledby="landing-heading"
          className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-4 pb-28 pt-16 text-center md:min-h-screen md:pb-32 md:pt-20"
          style={{
            backgroundColor: "#00332a",
            backgroundImage: "url(/brand/hero-bg.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Dark overlay — makes text readable over the photo */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(160deg, rgba(0,25,18,0.86) 0%, rgba(0,51,42,0.72) 50%, rgba(0,25,18,0.90) 100%)",
            }}
          />

          {/* Subtle vignette */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(0,0,0,0.18) 0%, transparent 70%)",
            }}
          />

          {/* Top gold shimmer line */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(241,229,172,0.45), transparent)",
            }}
          />

          {/* ── Hero content ── */}
          <div className="relative z-10 mx-auto w-full max-w-4xl">

            {/* Eyebrow pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-gold/35 bg-black/20 px-5 py-2 backdrop-blur-sm">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
              <span className="font-sans text-sm font-semibold text-brand-gold">
                বাংলাদেশ &nbsp;·&nbsp; অর্গানিক &nbsp;·&nbsp; প্রমাণিত বিক্রেতা
              </span>
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
            </div>

            {/* Main headline */}
            <h1
              id="landing-heading"
              className="font-display mt-8 text-[clamp(2.8rem,9vw,6rem)] font-extrabold leading-[1.1] text-white"
              style={{
                textShadow: "0 2px 24px rgba(0,0,0,0.6), 0 1px 6px rgba(0,0,0,0.4)",
              }}
            >
              সরাসরি উৎপাদকের
              <span
                className="mt-2 block"
                style={{
                  color: "#f1e5ac",
                  textShadow:
                    "0 2px 28px rgba(0,0,0,0.55), 0 0 48px rgba(241,229,172,0.12)",
                }}
              >
                কাছ থেকে
              </span>
            </h1>

            {/* Decorative divider */}
            <div className="mx-auto mt-7 flex max-w-xs items-center justify-center gap-4">
              <div
                className="h-px flex-1"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(241,229,172,0.55))",
                }}
              />
              <div className="h-1.5 w-1.5 rounded-full bg-brand-gold/70" />
              <div
                className="h-px flex-1"
                style={{
                  background:
                    "linear-gradient(to left, transparent, rgba(241,229,172,0.55))",
                }}
              />
            </div>

            {/* Tagline */}
            <p
              className="mx-auto mt-6 max-w-2xl font-sans text-[1.1rem] font-medium leading-[2] text-white md:text-xl md:leading-[1.9]"
              style={{ textShadow: "0 1px 10px rgba(0,0,0,0.55)" }}
            >
              সুস্থ জীবনের জন্য প্রমাণিত অর্গানিক খাবার ও বিশ্বস্ত
              বিক্রেতাদের এক মার্কেটপ্লেস।
              <br className="hidden sm:block" />
              সারা বাংলাদেশ থেকে নিরাপদ কেনাকাটা।
            </p>

            {/* CTAs */}
            <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
              <Link
                href="/shop"
                className="inline-flex min-h-[3.5rem] min-w-[250px] items-center justify-center rounded-full bg-brand-gold px-12 text-base font-bold text-brand-emerald shadow-2xl shadow-black/40 outline-none ring-offset-2 ring-offset-transparent transition-all hover:-translate-y-1 hover:bg-white hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-brand-gold motion-reduce:transform-none"
              >
                কেনাকাটা শুরু করুন
              </Link>
              <Link
                href="/categories"
                className="inline-flex min-h-[3.5rem] min-w-[210px] items-center justify-center rounded-full border-2 border-white/35 bg-black/15 px-10 text-base font-semibold text-white backdrop-blur-sm outline-none ring-offset-2 ring-offset-transparent transition-all hover:border-brand-gold/60 hover:text-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold motion-reduce:transform-none"
              >
                বিভাগ দেখুন
              </Link>
            </div>

            {/* Trust chips */}
            <ul className="mx-auto mt-14 flex flex-wrap items-center justify-center gap-3">
              {[
                "প্রমাণিত বিক্রেতা",
                "সরাসরি উৎপাদন লাইন",
                "দেশজুড়ে ডেলিভারি",
              ].map((label) => (
                <li
                  key={label}
                  className="rounded-full border border-white/25 bg-black/20 px-5 py-2 font-sans text-sm font-semibold text-white backdrop-blur-sm"
                >
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Wave into next section */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-0 right-0"
          >
            <svg
              viewBox="0 0 1440 64"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="block h-14 w-full md:h-16"
            >
              <path
                d="M0 64V38C240 12 480 0 720 6C960 12 1200 30 1440 38V64H0Z"
                fill="#f6f8f6"
              />
            </svg>
          </div>
        </section>

        {/* ── STATS STRIP ──────────────────────────────────── */}
        <section aria-label="পরিসংখ্যান" className="bg-surface px-4 pb-14 pt-12">
          <div className="mx-auto max-w-5xl">
            <ul className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {stats.map((s) => (
                <li key={s.label} className="flex flex-col items-center text-center">
                  <span className="font-display text-4xl font-extrabold text-brand-emerald md:text-5xl">
                    {s.number}
                  </span>
                  <span className="mt-2 font-sans text-sm font-medium text-foreground/60 md:text-base">
                    {s.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── CATEGORIES ───────────────────────────────────── */}
        <section
          aria-labelledby="categories-heading"
          className="bg-surface px-4 pb-24 pt-6"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-sans text-sm font-semibold uppercase tracking-wider text-brand-emerald/55">
                  আমাদের সংগ্রহ
                </p>
                <h2
                  id="categories-heading"
                  className="font-display mt-2 text-3xl font-bold text-brand-emerald md:text-4xl"
                >
                  জনপ্রিয় বিভাগ
                </h2>
                <p className="mt-2 max-w-lg font-sans text-base leading-relaxed text-foreground/60">
                  বিশ্বস্ত উৎস থেকে সরাসরি—একটাই মার্কেটপ্লেস, অনেক পছন্দ।
                </p>
              </div>
              <Link
                href="/categories"
                className="shrink-0 font-sans text-sm font-bold text-brand-emerald underline-offset-4 hover:underline"
              >
                সব বিভাগ দেখুন →
              </Link>
            </div>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => (
                <li key={cat.title}>
                  <Link
                    href="/shop"
                    className="group flex h-full flex-col rounded-2xl border border-brand-emerald/10 bg-white p-7 shadow-sm outline-none transition-all hover:-translate-y-1 hover:border-brand-emerald/25 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-brand-gold motion-reduce:transform-none"
                  >
                    <span
                      className="mb-5 block h-1 w-10 rounded-full transition-[width] duration-300 group-hover:w-16"
                      style={{ background: "var(--color-brand-gold-deep)" }}
                    />
                    <h3 className="font-display text-xl font-bold leading-snug text-brand-emerald md:text-2xl">
                      {cat.title}
                    </h3>
                    <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-foreground/60">
                      {cat.blurb}
                    </p>
                    <span className="mt-6 font-sans text-sm font-bold text-brand-emerald underline-offset-4 group-hover:underline">
                      দোকানে যান →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── TRUST SECTION ────────────────────────────────── */}
        <section
          aria-labelledby="trust-heading"
          className="px-4 py-24"
          style={{
            background:
              "linear-gradient(160deg, #001f19 0%, #0a4a3d 50%, #00332a 100%)",
          }}
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <p className="font-sans text-sm font-semibold uppercase tracking-wider text-brand-gold/60">
                কেন অর্গানিক পন্য
              </p>
              <h2
                id="trust-heading"
                className="font-display mt-3 text-3xl font-bold text-white md:text-4xl"
                style={{ textShadow: "0 1px 12px rgba(0,0,0,0.35)" }}
              >
                বিশ্বাসের সাথে কেনাকাটা
              </h2>
              <p className="mx-auto mt-4 max-w-lg font-sans text-base font-medium leading-relaxed text-white/70">
                আমরা নিশ্চিত করি প্রতিটি পণ্য আপনার পরিবারের জন্য নিরাপদ ও
                বিশ্বস্ত।
              </p>
            </div>

            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {trustPoints.map((tp) => (
                <li
                  key={tp.label}
                  className="rounded-2xl border border-white/10 bg-white/6 p-7"
                >
                  <div
                    className="mb-5 h-1 w-10 rounded-full"
                    style={{ background: "#f1e5ac" }}
                  />
                  <p className="font-display text-lg font-bold text-brand-gold">
                    {tp.label}
                  </p>
                  <p className="mt-2 font-sans text-sm font-medium leading-relaxed text-white/65">
                    {tp.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── SELLER CTA ───────────────────────────────────── */}
        <section aria-label="বিক্রেতা হোন" className="bg-surface px-4 py-20">
          <div className="mx-auto max-w-3xl rounded-3xl border border-brand-emerald/12 bg-white p-10 text-center shadow-xl md:p-14">
            <p className="font-sans text-sm font-semibold uppercase tracking-wider text-brand-emerald/55">
              আপনিও যোগ দিন
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold text-brand-emerald md:text-4xl">
              বিক্রেতা হিসেবে নিবন্ধন করুন
            </h2>
            <p className="mx-auto mt-5 max-w-lg font-sans text-base font-medium leading-relaxed text-foreground/60">
              আপনার অর্গানিক পণ্য সারা বাংলাদেশে বিক্রি করুন। প্রমাণিত
              বিক্রেতা হিসেবে আমাদের সাথে থাকুন।
            </p>
            <Link
              href="/sell"
              className="mt-9 inline-flex min-h-[3.25rem] items-center justify-center rounded-full bg-brand-emerald px-12 font-sans text-base font-bold text-brand-gold shadow-lg shadow-brand-emerald/25 outline-none ring-offset-2 transition-all hover:-translate-y-0.5 hover:bg-brand-emerald-mid hover:shadow-xl focus-visible:ring-2 focus-visible:ring-brand-emerald motion-reduce:transform-none"
            >
              বিক্রেতা হিসেবে শুরু করুন
            </Link>
          </div>
        </section>
      </main>

      {/* ── FOOTER ────────────────────────────────────────── */}
      <footer className="border-t border-brand-gold/15 bg-brand-emerald text-brand-gold/80">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/brand/organic-ponno-logo.png"
              alt="অর্গানিক পন্য"
              width={100}
              height={100}
              className="mb-4 h-12 w-auto object-contain"
            />
            <p className="font-sans text-sm font-medium leading-relaxed text-brand-gold/65">
              বাংলাদেশে অর্গানিক-পজিশনড খাবার ও বিশ্বস্ত বিক্রেতাদের জন্য
              মার্কেটপ্লেস।
            </p>
            <a
              href={siteConfig.facebookUrl}
              rel="noopener noreferrer"
              target="_blank"
              className="mt-4 inline-block font-sans text-sm font-semibold text-brand-gold underline-offset-4 hover:underline"
            >
              ফেসবুক পেজ →
            </a>
          </div>

          <div>
            <p className="font-sans text-sm font-bold text-brand-gold">গ্রাহক সেবা</p>
            <ul className="mt-4 space-y-2.5 font-sans text-sm">
              <li>
                <Link href="/help" className="font-medium hover:text-brand-gold">
                  সাহায্য কেন্দ্র
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-medium hover:text-brand-gold">
                  যোগাযোগ
                </Link>
              </li>
              <li>
                <Link href="/track" className="font-medium hover:text-brand-gold">
                  অর্ডার ট্র্যাক করুন
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-sans text-sm font-bold text-brand-gold">নীতিমালা</p>
            <ul className="mt-4 space-y-2.5 font-sans text-sm">
              <li>
                <Link href="/terms" className="font-medium hover:text-brand-gold">
                  শর্তাবলী
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="font-medium hover:text-brand-gold">
                  গোপনীয়তা নীতি
                </Link>
              </li>
              <li>
                <Link href="/returns" className="font-medium hover:text-brand-gold">
                  রিটার্ন নীতি
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-sans text-sm font-bold text-brand-gold">পেমেন্ট ও ডেলিভারি</p>
            <p className="mt-4 font-sans text-sm font-medium leading-relaxed text-brand-gold/65">
              ক্যাশ অন ডেলিভারি, বিকাশ, নগদ ও স্থানীয় পেমেন্ট গেটওয়ে।
            </p>
            <p className="mt-3 font-sans text-sm font-medium text-brand-gold/65">
              সারা বাংলাদেশে ডেলিভারি।
            </p>
          </div>
        </div>

        <div className="border-t border-brand-gold/10 px-4 py-6 text-center font-sans text-xs font-medium text-brand-gold/45">
          © {new Date().getFullYear()} অর্গানিক পন্য। সর্বস্বত্ব সংরক্ষিত।
        </div>
      </footer>
    </div>
  );
}
