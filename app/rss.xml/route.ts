import { Feed } from 'feed';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const feed = new Feed({
    title: '明睿博客',
    description: '个人作品与随笔',
    id: baseUrl,
    link: baseUrl,
    language: 'zh-CN',
    copyright: `© ${new Date().getFullYear()} 明睿`,
  });

  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { publishedAt: 'desc' },
    take: 20,
  });

  for (const post of posts) {
    feed.addItem({
      title: post.title,
      id: `${baseUrl}/posts/${post.slug}`,
      link: `${baseUrl}/posts/${post.slug}`,
      description: post.excerpt ?? '',
      content: post.content,
      date: post.publishedAt ?? post.createdAt,
      author: [{ name: '明睿' }],
    });
  }

  return new Response(feed.rss2(), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
