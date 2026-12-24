import Link from 'next/link';
import { redirect } from 'next/navigation';
import GoogleButton from '@/components/GoogleButton';
import SignupForm from '@/components/SignupForm';
import { getCurrentUserId } from '@/lib/dal/auth';

export default async function SignupPage() {
  const userId = await getCurrentUserId();
  if (userId) redirect('/teams');

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-10">
      <Link href="/" className="mb-6 font-en text-2xl font-bold text-primary transition-opacity duration-400 ease-base hover:opacity-80">
        Fan Score Note
      </Link>

      <div className="w-full max-w-[400px] rounded-base border border-bg-deep bg-white p-6 shadow-sm">
        <h1 className="mb-6 text-center text-2xl font-bold">新規登録</h1>
        <div className="flex flex-col gap-4">
          <GoogleButton text="Googleで登録" />

          <p className="flex items-center gap-3 text-xs text-muted before:h-px before:flex-1 before:bg-bg-deep after:h-px after:flex-1 after:bg-bg-deep">
            または
          </p>

          <SignupForm />
        </div>
      </div>
    </main>
  );
}
