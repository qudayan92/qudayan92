import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import PostForm from '../new/PostForm';

export const dynamic = 'force-dynamic';

export default async function EditPost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  if (!session.userId) redirect('/admin/login');

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) notFound();

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-serif font-bold text-ink-900 mb-6">
        编辑文章
      </h1>
      <PostForm
        userId={session.userId}
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          content: post.content,
          excerpt: post.excerpt ?? '',
          coverImage: post.coverImage ?? '',
          published: post.published,
        }}
      />
    </div>
  );
}
