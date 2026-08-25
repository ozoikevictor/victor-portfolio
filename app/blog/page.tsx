import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Original software development articles by Ozoike Victor Chibuike about full-stack development, testing, developer productivity and portfolio projects.",
};

export default function BlogPage() {
  return (
    <PageShell>
      <main className="min-h-screen bg-slate-100 text-slate-950 dark:bg-[#0B1120] dark:text-white px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-cyan-500 dark:text-cyan-400 text-center uppercase tracking-[6px]">
            Blog
          </p>
          <h1 className="mt-4 text-center text-4xl font-bold md:text-6xl">
            Software Notes & Lessons
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-slate-600 dark:text-gray-400">
            Original articles from my portfolio on development practice, testing,
            developer productivity, and lessons from building real projects.
          </p>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-[0_20px_50px_rgba(6,182,212,0.16)] dark:border-gray-800 dark:bg-gray-900"
              >
                <p className="text-sm font-semibold uppercase tracking-[4px] text-cyan-500">
                  {post.category}
                </p>
                <h2 className="mt-4 text-2xl font-bold">{post.title}</h2>
                <p className="mt-3 text-sm text-slate-500 dark:text-gray-500">
                  {post.date} • {post.readTime}
                </p>
                <p className="mt-5 leading-7 text-slate-600 dark:text-gray-400">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-7 inline-flex rounded-xl bg-cyan-500 px-5 py-3 font-bold text-black transition hover:bg-cyan-400"
                >
                  Read Article
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
    </PageShell>
  );
}
