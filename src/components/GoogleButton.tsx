'use client';

import Image from 'next/image';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type GoogleButtonProps = {
  text: string;
};

export default function GoogleButton({ text }: GoogleButtonProps) {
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
      <button
        type="button"
        onClick={handleClick}
        className="relative flex h-11 items-center justify-center rounded-sm border border-bg-deep bg-white px-4 text-sm font-bold text-primary transition-colors duration-400 ease-base hover:bg-bg"
      >
        <Image src="/google.svg" alt="" width={24} height={24} className="absolute left-2" />
        {text}
      </button>
      {error && (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
