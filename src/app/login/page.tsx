import { redirect } from 'next/navigation';
import LoginForm from '@/components/LoginForm';
import { getCurrentUserId } from '@/lib/dal/auth';

export default async function LoginPage() {
  const userId = await getCurrentUserId();
  if (userId) redirect('/teams');

  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="mb-6 text-center text-2xl font-bold">ログイン</h1>
      <LoginForm />
    </main>
  );
}
