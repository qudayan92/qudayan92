'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export interface WorkFormInitial {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  coverImage: string;
  techStack: string[];
  url: string;
  repoUrl: string;
  published: boolean;
}

export default function WorkForm({ initial }: { initial?: WorkFormInitial }) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? '');
  const [slug, setSlug] = useState(initial?.slug ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [content, setContent] = useState(initial?.content ?? '');
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? '');
  const [techStack, setTechStack] = useState(
    (initial?.techStack ?? []).join(', '),
  );
  const [url, setUrl] = useState(initial?.url ?? '');
  const [repoUrl, setRepoUrl] = useState(initial?.repoUrl ?? '');
  const [published, setPublished] = useState(initial?.published ?? false);
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    const apiUrl = initial ? `/api/works/${initial.id}` : '/api/works';
    const method = initial ? 'PUT' : 'POST';
    const res = await fetch(apiUrl, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        slug,
        description,
        content,
        coverImage,
        techStack: techStack
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        url,
        repoUrl,
        published,
      }),
    });
    setSaving(false);
    if (res.ok) {
      router.push('/admin/works');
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
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="简介"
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
      <input
        type="text"
        value={techStack}
        onChange={(e) => setTechStack(e.target.value)}
        placeholder="技术栈 (逗号分隔, 如: Next.js, Prisma)"
        className="w-full px-3 py-2 border border-paper-300 rounded bg-paper-50 text-ink-900"
      />
      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="在线访问 URL (可选)"
        className="w-full px-3 py-2 border border-paper-300 rounded bg-paper-50 text-ink-900"
      />
      <input
        type="url"
        value={repoUrl}
        onChange={(e) => setRepoUrl(e.target.value)}
        placeholder="源代码 URL (可选)"
        className="w-full px-3 py-2 border border-paper-300 rounded bg-paper-50 text-ink-900"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="详细介绍 (Markdown, 可选)"
        rows={15}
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
