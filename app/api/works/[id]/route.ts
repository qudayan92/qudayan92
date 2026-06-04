import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

const workUpdateSchema = z.object({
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

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: '未授权' }, { status: 401 });
  }

  const { id } = await params;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: '无效的请求' }, { status: 400 });
  }

  const parsed = workUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? '校验失败' },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const existing = await prisma.work.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: '作品不存在' }, { status: 404 });
  }

  try {
    const work = await prisma.work.update({
      where: { id },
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
        publishedAt: data.published
          ? (existing.publishedAt ?? new Date())
          : null,
      },
    });
    return NextResponse.json({ id: work.id });
  } catch {
    return NextResponse.json(
      { error: '更新失败 (slug 可能冲突)' },
      { status: 409 },
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: '未授权' }, { status: 401 });
  }

  const { id } = await params;
  try {
    await prisma.work.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: '删除失败' }, { status: 404 });
  }
}
