import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [recentPosts, recentWorks] = await Promise.all([
    prisma.post.findMany({
      where: { published: true },
      orderBy: { publishedAt: 'desc' },
      take: 5,
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        publishedAt: true,
      },
    }),
    prisma.work.findMany({
      where: { published: true },
      orderBy: { publishedAt: 'desc' },
      take: 4,
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        techStack: true,
        url: true,
      },
    }),
  ]);

  return (
    <div className="space-y-16">
      <section className="text-center py-10">
        <h1 className="text-4xl font-serif font-bold text-ink-900 mb-3">
          明睿
        </h1>
        <p className="text-ink-700">作品 · 随笔 · 实验</p>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-2xl font-serif font-bold text-ink-900">
            最近文章
          </h2>
          <Link
            href="/posts"
            className="text-sm text-copper-600 hover:underline"
          >
            所有文章 →
          </Link>
        </div>
        <ul className="space-y-6">
          {recentPosts.length === 0 && (
            <li className="text-ink-700">暂无文章</li>
          )}
          {recentPosts.map((p) => (
            <li key={p.id} className="border-b border-paper-200 pb-4">
              <Link
                href={`/posts/${p.slug}`}
                className="block hover:text-copper-600"
              >
                <h3 className="text-lg font-serif font-semibold text-ink-900">
                  {p.title}
                </h3>
                {p.excerpt && (
                  <p className="text-ink-700 text-sm mt-1">{p.excerpt}</p>
                )}
                {p.publishedAt && (
                  <time className="text-xs text-ink-700 mt-2 block">
                    {new Date(p.publishedAt).toLocaleDateString('zh-CN')}
                  </time>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-2xl font-serif font-bold text-ink-900">作品</h2>
          <Link
            href="/works"
            className="text-sm text-copper-600 hover:underline"
          >
            所有作品 →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recentWorks.length === 0 && (
            <p className="text-ink-700">暂无作品</p>
          )}
          {recentWorks.map((w) => (
            <article
              key={w.id}
              className="border border-paper-300 rounded-lg p-5 bg-paper-100 hover:border-copper-500 transition"
            >
              <h3 className="text-lg font-serif font-semibold text-ink-900 mb-2">
                <Link
                  href={`/works/${w.slug}`}
                  className="hover:text-copper-600"
                >
                  {w.title}
                </Link>
              </h3>
              <p className="text-sm text-ink-700 mb-3">{w.description}</p>
              {w.techStack.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {w.techStack.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 bg-paper-200 text-ink-700 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              {w.url && (
                <a
                  href={w.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-copper-600 hover:underline"
                >
                  访问 →
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
