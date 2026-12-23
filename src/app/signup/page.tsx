import { redirect } from 'next/navigation';
import SignupForm from '@/components/SignupForm';
import { getCurrentUserId } from '@/lib/dal/auth';

// TODO: カードの枠（ロゴ、Google のボタン、区切り線）を置く
export default async function SignupPage() {
  const userId = await getCurrentUserId();
  if (userId) redirect('/teams');

  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="mb-6 text-center text-2xl font-bold">新規登録</h1>
      <SignupForm />
    </main>
  );
}
