import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

const workCreateSchema = z.object({
  title: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/i),
  description: z.string().min(1),
  content: z.string().optional().default(''),
  coverImage: z.string().optional().default(''),
  techStack: z.array(z.string()).optional().default([]),
  url: z.string().optional().default(''),
  repoUrl: z.string().optional().default(''),
  published: z.boolean().optional().default(false),
});

export async function POST(req: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: '未授权' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: '无效的请求' }, { status: 400 });
  }

  const parsed = workCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? '校验失败' },
      { status: 400 },
    );
  }

  const data = parsed.data;

  try {
    const work = await prisma.work.create({
      data: {
        title: data.title,
        slug: data.slug,
        description: data.description,
        content: data.content || null,
        coverImage: data.coverImage || null,
        techStack: data.techStack,
        url: data.url || null,
        repoUrl: data.repoUrl || null,
        published: data.published,
        publishedAt: data.published ? new Date() : null,
      },
    });
    return NextResponse.json({ id: work.id });
  } catch {
    return NextResponse.json(
      { error: '保存失败 (slug 可能已存在)' },
      { status: 409 },
    );
  }
}
