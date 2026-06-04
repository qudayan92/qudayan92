import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import WorkForm from '../new/WorkForm';

export const dynamic = 'force-dynamic';

export default async function EditWork({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  if (!session.userId) redirect('/admin/login');

  const work = await prisma.work.findUnique({ where: { id } });
  if (!work) notFound();

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-serif font-bold text-ink-900 mb-6">
        编辑作品
      </h1>
      <WorkForm
        initial={{
          id: work.id,
          title: work.title,
          slug: work.slug,
          description: work.description,
          content: work.content ?? '',
          coverImage: work.coverImage ?? '',
          techStack: work.techStack,
          url: work.url ?? '',
          repoUrl: work.repoUrl ?? '',
          published: work.published,
        }}
      />
    </div>
  );
}
