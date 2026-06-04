'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export interface PostFormInitial {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage: string;
  published: boolean;
}

export default function PostForm({
  userId: _userId,
  initial,
}: {
  userId: string;
  initial?: PostFormInitial;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? '');
  const [slug, setSlug] = useState(initial?.slug ?? '');
  const [content, setContent] = useState(initial?.content ?? '');
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? '');
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? '');
  const [published, setPublished] = useState(initial?.published ?? false);
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    const url = initial ? `/api/posts/${initial.id}` : '/api/posts';
    const method = initial ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        slug,
        content,
        excerpt,
        coverImage,
        published,
      }),
    });
    setSaving(false);
    if (res.ok) {
      router.push('/admin/posts');
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      alert(data.error || '保存失败');
    }
  }

  return (
    <div className="space-y-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="标题"
        className="w-full px-3 py-2 border border-paper-300 rounded bg-paper-50 text-ink-900 text-lg"
      />
      <input
        type="text"
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
        placeholder="URL 标识 (英文/数字/-)"
        className="w-full px-3 py-2 border border-paper-300 rounded bg-paper-50 text-ink-900"
      />
      <textarea
        value={excerpt}
        onChange={(e) => setExcerpt(e.target.value)}
        placeholder="摘要 (可选)"
        rows={2}
        className="w-full px-3 py-2 border border-paper-300 rounded bg-paper-50 text-ink-900"
      />
      <input
        type="text"
        value={coverImage}
        onChange={(e) => setCoverImage(e.target.value)}
        placeholder="封面图 URL (可选)"
        className="w-full px-3 py-2 border border-paper-300 rounded bg-paper-50 text-ink-900"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Markdown 内容"
        rows={20}
        className="w-full px-3 py-2 border border-paper-300 rounded bg-paper-50 text-ink-900 font-mono text-sm"
      />
      <label className="flex items-center gap-2 text-ink-700">
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
        />
        发布
      </label>
      <button
        onClick={save}
        disabled={saving}
        className="px-6 py-2 bg-copper-600 text-paper-50 rounded hover:bg-copper-700 disabled:opacity-50"
      >
        {saving ? '保存中...' : '保存'}
      </button>
    </div>
  );
}
