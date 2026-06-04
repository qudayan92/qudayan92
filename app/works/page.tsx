import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function WorksList() {
  const works = await prisma.work.findMany({
    where: { published: true },
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-ink-900 mb-8">
        作品集
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {works.length === 0 && <p className="text-ink-700">暂无作品</p>}
        {works.map((w) => (
          <article
            key={w.id}
            className="border border-paper-300 rounded-lg p-6 bg-paper-100 hover:border-copper-500 transition"
          >
            <h2 className="text-xl font-serif font-semibold text-ink-900 mb-2">
              <Link
                href={`/works/${w.slug}`}
                className="hover:text-copper-600"
              >
                {w.title}
              </Link>
            </h2>
            <p className="text-ink-700 mb-3">{w.description}</p>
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
            <div className="flex gap-4 text-sm">
              {w.url && (
                <a
                  href={w.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-copper-600 hover:underline"
                >
                  在线访问 →
                </a>
              )}
              {w.repoUrl && (
                <a
                  href={w.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-copper-600 hover:underline"
                >
                  源代码 →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
