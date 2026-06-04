import Link from 'next/link';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function AdminWorks() {
  const session = await getSession();
  if (!session.userId) redirect('/admin/login');

  const works = await prisma.work.findMany({ orderBy: { updatedAt: 'desc' } });

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif font-bold text-ink-900">
          作品管理
        </h1>
        <Link
          href="/admin/works/new"
          className="px-4 py-2 bg-copper-600 text-paper-50 rounded hover:bg-copper-700"
        >
          新建作品
        </Link>
      </div>
      <ul className="space-y-3">
        {works.map((w) => (
          <li
            key={w.id}
            className="flex items-center justify-between border-b border-paper-200 py-2"
          >
            <span className="text-ink-900">{w.title}</span>
            <div className="flex gap-4 text-sm">
              {w.published ? (
                <span className="text-green-700">已发布</span>
              ) : (
                <span className="text-ink-700">草稿</span>
              )}
              <Link
                href={`/admin/works/${w.id}`}
                className="text-copper-600 hover:underline"
              >
                编辑
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
