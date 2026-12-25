import { Inter, Noto_Sans_JP } from 'next/font/google';
import type { ReactNode } from 'react';
import './global.css';

const notoSansJp = Noto_Sans_JP({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-noto-sans-jp',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" className={`${notoSansJp.variable} ${inter.variable}`}>
      <body className="flex flex-col min-h-dvh">{children}</body>
    </html>
  );
}
