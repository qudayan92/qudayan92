import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function PostsList() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { publishedAt: 'desc' },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      publishedAt: true,
    },
  });

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-ink-900 mb-8">
        所有文章
      </h1>
      <ul className="space-y-8">
        {posts.length === 0 && <li className="text-ink-700">暂无文章</li>}
        {posts.map((p) => (
          <li key={p.id} className="border-b border-paper-200 pb-6">
            <Link
              href={`/posts/${p.slug}`}
              className="block hover:text-copper-600"
            >
              <h2 className="text-xl font-serif font-semibold text-ink-900 mb-2">
                {p.title}
              </h2>
              {p.excerpt && <p className="text-ink-700 mb-2">{p.excerpt}</p>}
              {p.publishedAt && (
                <time className="text-sm text-ink-700">
                  {new Date(p.publishedAt).toLocaleDateString('zh-CN')}
                </time>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
