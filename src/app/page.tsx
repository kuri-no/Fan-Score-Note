import Image from 'next/image';
import { redirect } from 'next/navigation';
import PageButton from '@/components/button/PageButton';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import Inner from '@/components/layout/Inner';
import Main from '@/components/layout/Main';
import { getCurrentUserId } from '@/lib/dal/auth';

export default async function Home() {
  const userId = await getCurrentUserId();
  if (userId) redirect('/teams/');

  return (
    <>
      <Header variant="guest" />

      <Main>
        <Inner>
          <div className="grid grid-cols-[auto_1fr] items-center gap-12 max-md:grid-cols-1 max-md:gap-6">
            <div>
              <h1 className="text-5xl leading-tight font-bold text-primary max-md:text-4xl max-md:leading-snug">
                観た試合を、
                <br />
                採点で残そう。
              </h1>
              <p className="max-w-[400px] mt-4 text-muted">
                欧州サッカーの選手を、試合ごとに採点。
                <br />
                あとから選手ごとに振り返れます。
              </p>
            </div>

            {/* TODO: 仮の内容。採点の機能ができたら、DB の採点を表示する */}
            <div className="p-12 border border-bg-deep rounded-base bg-bg-dark max-md:p-4">
              <div className="p-4 border border-bg-deep rounded-base bg-white">
                <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
                  <Image src="/icon_3.svg" className="p-3 rounded-full bg-primary-pale" width={48} height={48} alt="" />
                  <div>
                    <p className="font-en font-bold">R. Silva</p>
                    <p className="font-en text-xs font-semibold text-muted">MCI</p>
                  </div>
                  <p className="grid place-items-center size-12 rounded-full bg-score-good font-en text-xl font-bold text-white">7.5</p>
                </div>
                <p className="mt-2 text-xs font-medium text-muted">攻撃 4 / 守備 3</p>
                <p className="mt-2 text-sm">後半の運動量が落ちなかった。守備の切り替えが早い。</p>
              </div>
            </div>
          </div>

          <ul className="grid grid-cols-3 gap-6 mt-12 pt-6 border-t border-bg-deep max-md:grid-cols-1">
            <li className="max-md:grid max-md:grid-cols-[auto_1fr] max-md:gap-3">
              <div className="grid place-items-center size-11 rounded-sm bg-primary-pale">
                <Image src="/icon_1.svg" width={20} height={20} alt="" />
              </div>
              <div>
                <h2 className="mt-3 text-xl font-bold text-primary-dark max-md:mt-0 max-md:text-base">選手を採点</h2>
                <p className="mt-1 text-muted">総合点と攻撃・守備の2項目で選手を採点</p>
              </div>
            </li>
            <li className="max-md:grid max-md:grid-cols-[auto_1fr] max-md:gap-3">
              <div className="grid place-items-center size-11 rounded-sm bg-primary-pale">
                <Image src="/icon_2.svg" width={20} height={20} alt="" />
              </div>
              <div>
                <h2 className="mt-3 text-xl font-bold text-primary-dark max-md:mt-0 max-md:text-base">感想も一緒に</h2>
                <p className="mt-1 text-muted">印象に残ったプレーをメモして、記憶が薄れる前に残せます。</p>
              </div>
            </li>
            <li className="max-md:grid max-md:grid-cols-[auto_1fr] max-md:gap-3">
              <div className="grid place-items-center size-11 rounded-sm bg-primary-pale">
                <Image src="/icon_3.svg" width={20} height={20} alt="" />
              </div>
              <div>
                <h2 className="mt-3 text-xl font-bold text-primary-dark max-md:mt-0 max-md:text-base">選手ごとに振り返る</h2>
                <p className="mt-1 text-muted">採点は試合日の順に並び、シーズンを通した変化が分かります。</p>
              </div>
            </li>
          </ul>

          <div className="grid grid-cols-2 gap-12 mt-12 p-8 border border-bg-deep rounded-base bg-white max-md:grid-cols-1 max-md:gap-4 max-md:mt-8 max-md:p-4">
            <div>
              <h2 className="text-xl font-bold">デモアカウントで試す</h2>
              <p className="mt-2 text-muted">登録せずに、すぐに操作を試せます。</p>
            </div>
            <div>
              <dl className="grid gap-2 p-3 rounded-sm bg-bg text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="font-medium text-muted">メールアドレス</dt>
                  <dd className="font-en font-bold text-primary-dark">demo@sample.com</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="font-medium text-muted">パスワード</dt>
                  <dd className="font-en font-bold text-primary-dark">demosample</dd>
                </div>
              </dl>
              <PageButton href="/login/" variant="full" text="デモアカウントでログイン画面へ" className="mt-3" />
            </div>
          </div>
        </Inner>
      </Main>

      <Footer />
    </>
  );
}
