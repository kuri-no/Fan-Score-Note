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
      <Main>{children}</Main>
      <Footer />
    </>
  );
}
