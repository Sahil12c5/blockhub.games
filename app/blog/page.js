import Link from "next/link";
import { getAllBlogPosts } from "@/data/blog";
import Breadcrumbs from "@/components/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { BookOpen, ArrowRight, Clock, Tag } from "lucide-react";

export const metadata = {
  title: {
    absolute: "Browser Game Guides & Strategy Tips | BlockHub.games",
  },
  description:
    "Read practical browser game guides, controls breakdowns, and strategy tips for car parking, 2-player, zombie, obby, and soccer games.",
  alternates: {
    canonical: "https://blockhub.games/blog",
  },
  openGraph: {
    title: "Browser Game Guides & Strategy Tips | BlockHub.games",
    description:
      "Read practical browser game guides, controls breakdowns, and strategy tips for car parking, 2-player, zombie, obby, and soccer games.",
    url: "https://blockhub.games/blog",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="space-y-8">
      <BreadcrumbJsonLd
        items={[
          {
            label: "Blog",
            href: "/blog",
          },
        ]}
      />

      <Breadcrumbs items={[{ label: "Blog" }]} />

      <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <BookOpen className="h-5 w-5" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Editorial Guides
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          BlockHub Game Guides, Controls &amp; Tips
        </h1>

        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          Practical guides written for players exploring HTML5 and WebGL browser games on BlockHub.games. Browse control breakdowns, genre comparisons, and gameplay tips across parking simulators, shared-keyboard multiplayer matches, zombie survival, obby courses, and soccer titles.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col justify-between gap-4 hover:border-emerald-500/40 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold">
                  <Tag className="h-3 w-3" />
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-black text-white leading-snug">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-emerald-400 transition-colors"
                >
                  {post.h1}
                </Link>
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                {post.intro}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <Link
                href={`/tag/${post.hubSlug}`}
                className="text-slate-400 hover:text-emerald-400 transition-colors font-medium"
              >
                {post.hubLabel}
              </Link>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span>Read guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
