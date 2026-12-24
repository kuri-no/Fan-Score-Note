'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { signup } from '@/actions/auth';
import PageButton from '@/components/PageButton';
import PageLink from '@/components/PageLink';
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
      {errors.root?.message && (
        <p role="alert" className="rounded-sm border border-danger bg-white p-3 text-sm text-danger">
          {errors.root.message}
        </p>
      )}

      <div className="grid gap-2">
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

      <div className="grid gap-2">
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

      <PageButton type="submit" variant="full" text={isSubmitting ? '登録中…' : '登録する'} disabled={isSubmitting} />

      <p className="text-center text-xs">
        アカウントをお持ちの方は <PageLink href="/login" text="ログイン" />
      </p>
    </form>
  );
}
