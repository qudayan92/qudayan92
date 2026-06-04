import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const trackSchema = z.object({
  slug: z.string().min(1),
  ip: z.string().optional().default('unknown'),
  userAgent: z.string().optional().default(''),
  referer: z.string().optional().default(''),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid' }, { status: 400 });
  }

  const parsed = trackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'invalid' }, { status: 400 });
  }

  const { slug, ip, userAgent, referer } = parsed.data;
  const post = await prisma.post.findUnique({
    where: { slug },
    select: { id: true, published: true },
  });
  if (!post || !post.published) {
    return NextResponse.json({ ok: true });
  }

  try {
    await prisma.$transaction([
      prisma.postView.create({
        data: {
          postId: post.id,
          ip,
          userAgent,
          referer: referer || null,
        },
      }),
      prisma.post.update({
        where: { id: post.id },
        data: { viewCount: { increment: 1 } },
      }),
    ]);
  } catch {
    // best-effort
  }

  return NextResponse.json({ ok: true });
}
