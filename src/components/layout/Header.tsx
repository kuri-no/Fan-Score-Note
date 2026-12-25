import Link from 'next/link';
import LogoutButton from '@/components/button/LogoutButton';
import PageButton from '@/components/button/PageButton';
import Inner from '@/components/layout/Inner';
import PageLink from '@/components/PageLink';

type HeaderProps = {
  variant?: 'guest';
};

export default function Header({ variant }: HeaderProps) {
  const isGuest = variant === 'guest';

  return (
    <header className="sticky top-0 z-10 bg-bg-dark shadow-sm">
      <Inner>
        <div className="flex items-center justify-between gap-3 h-16">
          <Link
            href={isGuest ? '/' : '/teams'}
            className="font-en text-xl font-bold text-primary transition-opacity duration-400 ease-base hover:opacity-80 max-md:text-base"
          >
            Fan Score Note
          </Link>

          {isGuest ? (
            <div className="flex items-center gap-4 max-md:gap-3">
              <PageLink href="/login" text="ログイン" className="text-sm max-md:text-xs" />
              <PageButton href="/signup" text="新規登録" />
            </div>
          ) : (
            <nav className="flex items-center gap-6 max-md:gap-3">
              <PageLink href="/teams" text="チーム" className="text-sm max-md:text-xs" />
              <PageLink href="/mypage" text="マイページ" className="text-sm max-md:text-xs" />
              <LogoutButton />
            </nav>
          )}
        </div>
      </Inner>
    </header>
  );
}
