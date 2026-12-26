'use client';

import Image from 'next/image';
import { useState } from 'react';
import { loginWithGoogle } from '@/actions/auth';

type GoogleButtonProps = {
  text: string;
};

export default function GoogleButton({ text }: GoogleButtonProps) {
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setError(null);

    const result = await loginWithGoogle();
    if (result?.error) setError(result.error);
  };

  return (
    <div className="grid gap-1">
      <button
        type="button"
        onClick={handleClick}
        className="relative grid place-items-center h-11 px-4 border border-bg-deep rounded-sm bg-white text-sm font-bold text-primary transition-colors duration-400 ease-base hover:bg-bg"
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
