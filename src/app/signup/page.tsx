import Link from 'next/link';
import { redirect } from 'next/navigation';
import GoogleButton from '@/components/button/GoogleButton';
import SignupForm from '@/components/form/SignupForm';
import Inner from '@/components/layout/Inner';
import Main from '@/components/layout/Main';
import { getCurrentUserId } from '@/lib/dal/auth';

export default async function SignupPage() {
  const userId = await getCurrentUserId();
  if (userId) redirect('/teams/');

  return (
    <Main variant="center">
      <Inner variant="narrow">
        <div className="grid justify-items-center">
          <Link href="/" className="font-en text-2xl font-bold text-primary transition-opacity duration-400 ease-base hover:opacity-80">
            Fan Score Note
          </Link>

          <div className="w-full max-w-[400px] mt-6 p-6 border border-bg-deep rounded-base bg-white shadow-sm">
            <h1 className="text-center text-2xl font-bold">新規登録</h1>
            <div className="grid gap-4 mt-6">
              <GoogleButton text="Googleで登録" />

              <p className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-xs text-muted before:h-px before:bg-bg-deep after:h-px after:bg-bg-deep">
                または
              </p>

              <SignupForm />
            </div>
          </div>
        </div>
      </Inner>
    </Main>
  );
}
