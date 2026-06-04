import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { RenderedMarkdown } from '@/lib/markdown';

export const dynamic = 'force-dynamic';

export default async function PostDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.post.findFirst({
    where: { slug, published: true },
    include: { tags: { include: { tag: true } } },
  });
  if (!post) notFound();

  return (
    <article className="max-w-3xl mx-auto">
      <header className="mb-8 pb-6 border-b border-paper-300">
        <h1 className="text-3xl font-serif font-bold text-ink-900 mb-3">
          {post.title}
        </h1>
        {post.publishedAt && (
          <time className="text-sm text-ink-700">
            {new Date(post.publishedAt).toLocaleDateString('zh-CN')}
          </time>
        )}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {post.tags.map(({ tag }) => (
              <span
                key={tag.id}
                className="text-xs px-2 py-1 bg-paper-200 text-ink-700 rounded"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}
      </header>
      <div className="prose-paper">
        <RenderedMarkdown source={post.content} />
      </div>
    </article>
  );
}
