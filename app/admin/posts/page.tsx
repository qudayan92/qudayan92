import Link from 'next/link';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function AdminPosts() {
  const session = await getSession();
  if (!session.userId) redirect('/admin/login');

  const posts = await prisma.post.findMany({
    orderBy: { updatedAt: 'desc' },
    include: { author: { select: { name: true } } },
  });

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif font-bold text-ink-900">
          文章管理
        </h1>
        <Link
          href="/admin/posts/new"
          className="px-4 py-2 bg-copper-600 text-paper-50 rounded hover:bg-copper-700"
        >
          新建文章
        </Link>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-paper-300">
            <th className="text-left py-2 text-ink-700">标题</th>
            <th className="text-left py-2 text-ink-700">状态</th>
            <th className="text-left py-2 text-ink-700">作者</th>
            <th className="text-left py-2 text-ink-700">更新</th>
            <th className="text-left py-2 text-ink-700">操作</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((p) => (
            <tr key={p.id} className="border-b border-paper-200">
              <td className="py-2 text-ink-900">{p.title}</td>
              <td className="py-2">
                {p.published ? (
                  <span className="text-xs px-2 py-0.5 bg-green-200 text-green-900 rounded">
                    已发布
                  </span>
                ) : (
                  <span className="text-xs px-2 py-0.5 bg-paper-200 text-ink-700 rounded">
                    草稿
                  </span>
                )}
              </td>
              <td className="py-2 text-ink-700 text-sm">{p.author.name}</td>
              <td className="py-2 text-ink-700 text-sm">
                {new Date(p.updatedAt).toLocaleString('zh-CN')}
              </td>
              <td className="py-2">
                <Link
                  href={`/admin/posts/${p.id}`}
                  className="text-copper-600 hover:underline text-sm"
                >
                  编辑
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
