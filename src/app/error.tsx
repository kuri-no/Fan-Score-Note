'use client';

import { useTransition } from 'react';
import PageButton from '@/components/button/PageButton';
import Inner from '@/components/layout/Inner';
import Main from '@/components/layout/Main';
import PageLink from '@/components/PageLink';

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  const [isPending, startTransition] = useTransition();

  return (
    <Main variant="center">
      <Inner variant="narrow">
        <div className="grid justify-items-center text-center">
          <h1 className="text-2xl font-bold text-primary-dark">エラーが発生しました</h1>
          <p className="mt-2 text-muted">時間をおいて、もう一度お試しください。</p>
          <PageButton text="再読み込み" className="mt-6" loading={isPending} onClick={() => startTransition(() => retry())} />
          <PageLink href="/" text="トップへ" className="mt-4 text-sm" />
        </div>
      </Inner>
    </Main>
  );
}
