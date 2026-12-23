import { redirect } from 'next/navigation';
import GoogleLoginButton from '@/components/GoogleLoginButton';
import LoginForm from '@/components/LoginForm';
import { getCurrentUserId } from '@/lib/dal/auth';

export default async function LoginPage() {
  const userId = await getCurrentUserId();
  if (userId) redirect('/teams');

  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="mb-6 text-center text-2xl font-bold">ログイン</h1>
      <div className="flex flex-col gap-6">
        <GoogleLoginButton text="Googleでログイン" />
        <LoginForm />
      </div>
    </main>
  );
}
