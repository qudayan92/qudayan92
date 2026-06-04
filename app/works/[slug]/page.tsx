import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { RenderedMarkdown } from '@/lib/markdown';

export const dynamic = 'force-dynamic';

export default async function WorkDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = await prisma.work.findFirst({
    where: { slug, published: true },
  });
  if (!work) notFound();

  return (
    <article className="max-w-3xl mx-auto">
      <header className="mb-8 pb-6 border-b border-paper-300">
        <h1 className="text-3xl font-serif font-bold text-ink-900 mb-3">
          {work.title}
        </h1>
        <p className="text-lg text-ink-700 mb-4">{work.description}</p>
        {work.techStack.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {work.techStack.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-1 bg-paper-200 text-ink-700 rounded"
              >
                {t}
              </span>
            ))}
          </div>
        )}
        <div className="flex gap-4 text-sm">
          {work.url && (
            <a
              href={work.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-copper-600 hover:underline"
            >
              在线访问 →
            </a>
          )}
          {work.repoUrl && (
            <a
              href={work.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-copper-600 hover:underline"
            >
              源代码 →
            </a>
          )}
        </div>
      </header>
      {work.content && (
        <div className="prose-paper">
          <RenderedMarkdown source={work.content} />
        </div>
      )}
    </article>
  );
}
