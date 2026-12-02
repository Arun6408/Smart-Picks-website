import Image from "next/image";
import Link from "next/link";
import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";
import { categories, site } from "@/lib/site";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="border-b border-sand/70 bg-linen">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-clay">{site.tagline}</p>
            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.05] sm:text-6xl">
              Warm, collected rooms, <em className="font-medium text-rust">picked smart</em>.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Boho-inspired decor ideas, clever organization and everyday finds for real homes, with handpicked
              picks you can order on Amazon.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/ideas" className="rounded-full bg-bark px-6 py-3 text-sm font-medium text-cream hover:bg-rust">
                Browse decor ideas
              </Link>
              <a
                href={site.pinterest.profileUrl}
                rel="noopener"
                className="rounded-full border border-bark px-6 py-3 text-sm font-medium text-bark hover:bg-bark hover:text-cream"
              >
                Follow on Pinterest
              </a>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <Image
              // shortcut: the logo doubles as the hero, swap in an AI room photo (public/images/hero-room.jpg) later
              src="/logo.jpg"
              alt={`${site.name} logo`}
              fill
              priority
              sizes="(min-width: 768px) 420px, 90vw"
              className="rounded-full object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14">
        <h2 className="font-serif text-3xl font-semibold">Shop by room</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {Object.entries(categories).map(([slug, c]) => (
            <Link
              key={slug}
              href={`/category/${slug}`}
              className="rounded-2xl border border-sand bg-white/60 p-5 transition hover:border-rust hover:bg-white"
            >
              <p className="font-serif text-2xl font-semibold text-bark">{c.title}</p>
              <p className="mt-1 text-sm text-muted">{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl font-semibold">Latest ideas</h2>
          <Link href="/ideas" className="text-sm font-medium text-rust hover:underline">
            See all →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 6).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
