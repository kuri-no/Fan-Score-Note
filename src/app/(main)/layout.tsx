import type { ReactNode } from 'react';
import Main from '@/components/layout/Main';

// TODO: 仮のレイアウト。チケット 05 で実装する
export default function MainLayout({ children }: { children: ReactNode }) {
  return <Main>{children}</Main>;
}
