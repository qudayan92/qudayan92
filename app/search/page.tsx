import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

type SearchResult = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  publishedAt: Date | null;
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() ?? '';

  let results: SearchResult[] = [];
  if (query) {
    const pattern = `%${query}%`;
    results = await prisma.$queryRaw<SearchResult[]>`
      SELECT id, title, slug, excerpt, "publishedAt"
      FROM "Post"
      WHERE published = true
        AND (title ILIKE ${pattern} OR content ILIKE ${pattern} OR excerpt ILIKE ${pattern})
      ORDER BY "publishedAt" DESC
      LIMIT 50
    `;
  }

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-ink-900 mb-6">搜索</h1>
      <form className="mb-8">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="输入关键词..."
          className="w-full px-4 py-3 border border-paper-300 rounded-lg bg-paper-100 text-ink-900 focus:outline-none focus:border-copper-500"
        />
      </form>
      {query && (
        <p className="text-sm text-ink-700 mb-4">
          找到 {results.length} 条结果
        </p>
      )}
      <ul className="space-y-6">
        {results.map((p) => (
          <li key={p.id} className="border-b border-paper-200 pb-4">
            <Link
              href={`/posts/${p.slug}`}
              className="block hover:text-copper-600"
            >
              <h2 className="text-lg font-serif font-semibold text-ink-900">
                {p.title}
              </h2>
              {p.excerpt && (
                <p className="text-sm text-ink-700 mt-1">{p.excerpt}</p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
