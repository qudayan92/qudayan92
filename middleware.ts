import { NextResponse, type NextRequest } from 'next/server';

export const config = {
  matcher: ['/posts/:path*'],
};

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith('/posts/') && pathname.split('/').length === 3) {
    const slug = pathname.split('/').pop();
    if (slug) {
      const trackUrl = req.nextUrl.clone();
      trackUrl.pathname = '/api/track';
      trackUrl.search = '';
      const forwarded = req.headers.get('x-forwarded-for') ?? '';
      const ip = forwarded.split(',')[0]?.trim() || 'unknown';
      void fetch(trackUrl.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug,
          ip,
          userAgent: req.headers.get('user-agent') ?? '',
          referer: req.headers.get('referer') ?? '',
        }),
      }).catch(() => {});
    }
  }

  return NextResponse.next();
}
