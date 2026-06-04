import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

const postCreateSchema = z.object({
  title: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/i, 'slug 只能包含字母、数字和连字符'),
  content: z.string().min(1),
  excerpt: z.string().optional().default(''),
  coverImage: z.string().optional().default(''),
  published: z.boolean().optional().default(false),
});

export async function POST(req: Request) {
  let session;
  try {
    session = await requireAdmin();
  } catch {
    return NextResponse.json({ error: '未授权' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: '无效的请求' }, { status: 400 });
  }

  const parsed = postCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? '校验失败' },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const authorId = session.userId;
  if (!authorId) {
    return NextResponse.json({ error: '未授权' }, { status: 401 });
  }

  try {
    const post = await prisma.post.create({
      data: {
        title: data.title,
        slug: data.slug,
        content: data.content,
        excerpt: data.excerpt || null,
        coverImage: data.coverImage || null,
        published: data.published,
        publishedAt: data.published ? new Date() : null,
        authorId,
      },
    });
    return NextResponse.json({ id: post.id });
  } catch {
    return NextResponse.json(
      { error: '保存失败 (slug 可能已存在)' },
      { status: 409 },
    );
  }
}
