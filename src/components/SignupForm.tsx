'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { signup } from '@/actions/auth';
import PageButton from '@/components/PageButton';
import { type SignupInput, signupSchema } from '@/lib/validations/auth';

export default function SignupForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupInput) => {
    const result = await signup(data);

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
          autoComplete="new-password"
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
        {isSubmitting ? '登録中…' : '登録する'}
      </button>

      <p className="text-center text-xs">
        アカウントをお持ちの方は <PageButton href="/login" text="ログイン" />
      </p>
    </form>
  );
}
