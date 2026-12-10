import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllBlogPosts, getBlogPostBySlug } from "@/data/blog";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { BookOpen, Clock, Calendar, Gamepad2, HelpCircle, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: {
      absolute: post.title,
    },
    description: post.metaDescription,
    alternates: {
      canonical: `https://blockhub.games/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url: `https://blockhub.games/blog/${post.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllBlogPosts().filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="max-w-4xl mx-auto space-y-8">
      <ArticleJsonLd post={post} />
      <BreadcrumbJsonLd
        items={[
          { label: "Blog", href: "/blog" },
          { label: post.h1, href: `/blog/${post.slug}` },
        ]}
      />

      <Breadcrumbs
        items={[
          { label: "Blog", href: "/blog" },
          { label: post.h1 },
        ]}
      />

      <header className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold">
            <BookOpen className="h-3.5 w-3.5" />
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {post.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
          {post.h1}
        </h1>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          {post.intro}
        </p>
      </header>

      <div className="space-y-6">
        {post.sections.map((sec, idx) => (
          <section
            key={idx}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7 space-y-3"
          >
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="text-sm text-slate-300 leading-relaxed">
                {para}
              </p>
            ))}
          </section>
        ))}

        {/* Featured Catalog Games List */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7 space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-emerald-400" />
            Featured Games to Play Now
          </h2>
          <ul className="space-y-3">
            {post.featuredGames.map((g) => (
              <li
                key={g.slug}
                className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <Link
                    href={`/game/${g.slug}`}
                    className="text-sm font-bold text-white hover:text-emerald-400 transition-colors"
                  >
                    {g.title}
                  </Link>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {g.summary}
                  </p>
                </div>
                <Link
                  href={`/game/${g.slug}`}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-bold transition-colors self-start sm:self-center"
                >
                  <span>Play</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ Section */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7 space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-cyan-400" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {post.faq.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4"
              >
                <h3 className="text-sm font-bold text-white mb-1">{item.q}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Hub Link */}
        <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-200 leading-relaxed">
            {post.closingText}{" "}
            <Link
              href={`/tag/${post.hubSlug}`}
              className="text-emerald-400 hover:text-emerald-300 font-bold underline"
            >
              {post.hubLabel}
            </Link>
            .
          </p>
          <Link
            href={`/tag/${post.hubSlug}`}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors self-start sm:self-center"
          >
            <span>Explore Hub</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>

        {/* More Guides */}
        <section className="pt-4 border-t border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">More Browser Game Guides</h2>
            <Link
              href="/blog"
              className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              All guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {allPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}`}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 hover:border-emerald-500/40 transition-colors"
              >
                <span className="text-[11px] font-semibold text-emerald-400 block mb-1">
                  {other.category}
                </span>
                <span className="text-xs font-bold text-white leading-snug block">
                  {other.h1}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
