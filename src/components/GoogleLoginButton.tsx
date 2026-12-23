'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type GoogleLoginButtonProps = {
  text: string;
};

export default function GoogleLoginButton({ text }: GoogleLoginButtonProps) {
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError('Google ログインを開始できませんでした。時間をおいて再度お試しください');
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <button type="button" onClick={handleClick} className="rounded border px-4 py-2">
        {text}
      </button>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
