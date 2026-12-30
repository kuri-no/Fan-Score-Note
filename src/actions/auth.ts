'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { type LoginInput, loginSchema, type SignupInput, signupSchema } from '@/lib/validations/auth';

// signup
export async function signup(input: SignupInput): Promise<{ error: string } | undefined> {
  const parsed = signupSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? '入力内容を確認してください' };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp(parsed.data);

  if (error) {
    if (error.code === 'user_already_exists') {
      return { error: 'このメールアドレスは登録済みです' };
    }
    console.error('新規登録に失敗しました', error);
    return { error: '新規登録に失敗しました。時間をおいて再度お試しください' };
  }

  redirect('/teams/');
}

// login
export async function login(input: LoginInput): Promise<{ error: string } | undefined> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? '入力内容を確認してください' };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    if (error.code === 'invalid_credentials') {
      return { error: 'メールアドレスまたはパスワードが正しくありません' };
    }
    console.error('ログインに失敗しました', error);
    return { error: 'ログインに失敗しました。時間をおいて再度お試しください' };
  }

  redirect('/teams/');
}

// google
export async function loginWithGoogle(): Promise<{ error: string } | undefined> {
  const origin = (await headers()).get('origin');

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${origin}/auth/callback` },
  });

  if (error) {
    console.error('Google ログインの開始に失敗しました', error);
    return { error: 'Google ログインを開始できませんでした。時間をおいて再度お試しください' };
  }

  redirect(data.url);
}

// logout
export async function logout(): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut({ scope: 'local' });

  if (error) console.error('ログアウトの処理でエラーが発生しました', error);

  redirect('/login/');
}
