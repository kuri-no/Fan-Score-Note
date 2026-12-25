import type { ReactNode } from 'react';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import Main from '@/components/layout/Main';
import { requireUser } from '@/lib/dal/auth';

export default async function MainLayout({ children }: { children: ReactNode }) {
  await requireUser();

  return (
    <>
      <Header />
      {/* 中身が少なくてもフッターを画面の下に置く。15 はヘッダーの高さ（h-15） */}
      <div className="grid min-h-[calc(100dvh-(--spacing(15)))] grid-cols-1 grid-rows-[1fr_auto]">
        <Main>{children}</Main>
        <Footer />
      </div>
    </>
  );
}
