import PageButton from '@/components/button/PageButton';
import Inner from '@/components/layout/Inner';
import Main from '@/components/layout/Main';

export default function NotFound() {
  return (
    <Main variant="center">
      <Inner variant="narrow">
        <div className="grid justify-items-center text-center">
          <p className="font-en text-5xl font-bold text-primary">404</p>
          <h1 className="mt-2 text-2xl font-bold">ページが見つかりません</h1>
          <p className="mt-2">
            URLが間違っているか、
            <br className="hidden max-md:block" />
            データが存在しません。
          </p>
          <PageButton href="/teams" text="チーム一覧へ" className="mt-6" />
        </div>
      </Inner>
    </Main>
  );
}
