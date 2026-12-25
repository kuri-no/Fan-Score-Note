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
  if (userId) redirect('/teams');

  return (
    <>
      <Header variant="guest" />

      <Main>
        <Inner>
          <section className="grid grid-cols-[auto_1fr] items-center gap-24 max-md:grid-cols-1">
            <div>
              <h1 className="text-5xl leading-tight font-bold text-primary max-md:text-3xl max-md:leading-snug">
                観た試合を、
                <br />
                採点で残そう。
              </h1>
              <p className="mt-4 max-w-[400px] text-muted">欧州サッカーの選手を、試合ごとに同じ項目で採点。<br />あとから選手ごとに振り返れます。</p>
            </div>

            {/* TODO: 仮の内容。採点の機能ができたら、DB の採点を表示する */}
            <div className="rounded-base border border-bg-deep bg-bg-dark p-12 max-md:p-4">
              <div className="rounded-base border border-bg-deep bg-white p-4 shadow-sm">
                <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
                  <Image src="/icon_2.svg" alt="" width={48} height={48} className="rounded-full bg-primary-pale p-3" />
                  <div>
                    <p className="font-en font-bold">R. Silva</p>
                    <p className="font-en text-xs font-semibold text-muted">MCI</p>
                  </div>
                  <p className="grid size-12 place-items-center rounded-full bg-score-good font-en text-xl font-bold text-white">7.5</p>
                </div>
                <p className="mt-2 text-xs text-muted">攻撃 4 / 守備 3</p>
                <p className="mt-2 text-sm">後半の運動量が落ちなかった。守備の切り替えが早い。</p>
              </div>
            </div>
          </section>

          <ul className="mt-12 grid grid-cols-3 gap-6 border-t border-bg-deep pt-6 max-md:mt-8 max-md:grid-cols-1 max-md:pt-6">
            <li className="grid content-start gap-3 max-md:grid-cols-[auto_1fr]">
              <div className="grid size-11 place-items-center rounded-sm bg-primary-pale">
                <Image src="/icon_1.svg" alt="" width={20} height={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold max-md:text-base">同じ項目で採点</h2>
                <p className="mt-1 text-muted">総合点と攻撃・守備の2項目で、毎試合同じフォーマットで記録できます。</p>
              </div>
            </li>
            <li className="grid content-start gap-3 max-md:grid-cols-[auto_1fr]">
              <div className="grid size-11 place-items-center rounded-sm bg-primary-pale">
                <Image src="/icon_2.svg" alt="" width={20} height={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold max-md:text-base">選手ごとに振り返る</h2>
                <p className="mt-1 text-muted">採点は試合日の順に並び、シーズンを通した変化が分かります。</p>
              </div>
            </li>
            <li className="grid content-start gap-3 max-md:grid-cols-[auto_1fr]">
              <div className="grid size-11 place-items-center rounded-sm bg-primary-pale">
                <Image src="/icon_3.svg" alt="" width={20} height={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold max-md:text-base">感想もひとことで</h2>
                <p className="mt-1 text-muted">印象に残ったプレーをメモして、記憶が薄れる前に残せます。</p>
              </div>
            </li>
          </ul>

          <section className="mt-12 grid grid-cols-2 gap-6 rounded-base border border-bg-deep bg-white p-8 max-md:mt-8 max-md:grid-cols-1 max-md:gap-4 max-md:p-4">
            <div>
              <h2 className="text-xl font-bold">デモアカウントで試す</h2>
              <p className="mt-1 text-muted">登録せずに、すぐに操作を試せます。</p>
            </div>
            <div>
              <dl className="grid gap-2 rounded-sm bg-bg p-3 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">メールアドレス</dt>
                  <dd className="font-en font-bold">demo@sample.com</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">パスワード</dt>
                  <dd className="font-en font-bold">demosample</dd>
                </div>
              </dl>
              <PageButton href="/login" variant="full" text="デモアカウントでログイン画面へ" className="mt-3" />
            </div>
          </section>
        </Inner>
      </Main>

      <Footer />
    </>
  );
}
