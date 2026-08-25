import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { getPost, posts } from "@/lib/blog";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
    twitter: {
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <PageShell>
      <main className="min-h-screen bg-slate-50 px-6 py-32 text-slate-950 dark:bg-gray-950 dark:text-white">
        <article className="mx-auto max-w-4xl">
          <Link href="/blog" className="font-semibold text-cyan-500">
            Back to Blog
          </Link>
          <p className="mt-10 text-sm font-semibold uppercase tracking-[5px] text-cyan-500">
            {post.category}
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
            {post.title}
          </h1>
          <p className="mt-5 text-slate-500 dark:text-gray-400">
            By Ozoike Victor Chibuike • {post.date} • {post.readTime}
          </p>
          <p className="mt-8 text-xl leading-9 text-slate-700 dark:text-gray-300">
            {post.excerpt}
          </p>

          <div className="mt-12 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold text-cyan-600 dark:text-cyan-300">
                  {section.heading}
                </h2>
                <p className="mt-4 text-lg leading-9 text-slate-700 dark:text-gray-300">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {post.references.length > 0 && (
            <section className="mt-14 rounded-2xl border border-cyan-500/20 bg-white p-6 dark:bg-gray-900">
              <h2 className="text-xl font-bold">References</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {post.references.map((reference) => (
                  <a
                    key={reference.href}
                    href={reference.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-cyan-500/30 px-4 py-2 text-sm font-semibold text-cyan-600 dark:text-cyan-300"
                  >
                    {reference.label}
                  </a>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
    </PageShell>
  );
}
