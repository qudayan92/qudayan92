import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: '明睿博客 — 作品与随笔',
  description: '个人作品集与博客',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="border-b border-paper-300 bg-paper-100">
          <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
            <Link
              href="/"
              className="text-xl font-serif font-bold text-ink-900"
            >
              明睿
            </Link>
            <nav className="flex gap-6 text-sm text-ink-700">
              <Link href="/posts" className="hover:text-copper-600">
                文章
              </Link>
              <Link href="/works" className="hover:text-copper-600">
                作品
              </Link>
              <Link href="/search" className="hover:text-copper-600">
                搜索
              </Link>
              <Link href="/rss.xml" className="hover:text-copper-600">
                RSS
              </Link>
              <Link href="/admin" className="hover:text-copper-600">
                后台
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
        <footer className="border-t border-paper-300 bg-paper-100 mt-20">
          <div className="mx-auto max-w-5xl px-6 py-6 text-center text-sm text-ink-700">
            © {new Date().getFullYear()} 明睿 · 用 Next.js + Prisma 构建
          </div>
        </footer>
      </body>
    </html>
  );
}
