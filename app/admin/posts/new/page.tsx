import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import PostForm from './PostForm';

export const dynamic = 'force-dynamic';

export default async function NewPost() {
  const session = await getSession();
  if (!session.userId) redirect('/admin/login');

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-serif font-bold text-ink-900 mb-6">
        新建文章
      </h1>
      <PostForm userId={session.userId} />
    </div>
  );
}
