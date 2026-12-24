'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { login } from '@/actions/auth';
import PageButton from '@/components/PageButton';
import { type LoginInput, loginSchema } from '@/lib/validations/auth';

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    const result = await login(data);

    if (result?.error) {
      setError('root', { message: result.error });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      {errors.root?.message && (
        <p role="alert" className="rounded-sm border border-danger bg-white p-3 text-sm text-danger">
          {errors.root.message}
        </p>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-bold">
          メールアドレス
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={errors.email ? true : undefined}
          className="h-12 rounded-sm border border-bg-deep bg-white px-3 text-base outline-none transition-colors duration-200 ease-base focus:border-primary aria-invalid:border-danger"
          {...register('email')}
        />
        {errors.email?.message && (
          <p role="alert" className="text-xs text-danger">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm font-bold">
          パスワード
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          aria-invalid={errors.password ? true : undefined}
          className="h-12 rounded-sm border border-bg-deep bg-white px-3 text-base outline-none transition-colors duration-200 ease-base focus:border-primary aria-invalid:border-danger"
          {...register('password')}
        />
        {errors.password?.message && (
          <p role="alert" className="text-xs text-danger">
            {errors.password.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="h-11 rounded-sm bg-primary px-4 text-sm font-bold text-white transition-colors duration-400 ease-base hover:bg-primary-dark disabled:opacity-50"
      >
        {isSubmitting ? 'ログイン中…' : 'ログイン'}
      </button>

      <p className="text-center text-xs">
        アカウントをお持ちでない方は <PageButton href="/signup" text="新規登録" />
      </p>
    </form>
  );
}
