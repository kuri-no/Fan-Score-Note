import type { ReactNode } from 'react';

type InnerProps = {
  children: ReactNode;
  variant?: 'narrow';
};

export default function Inner({ children, variant }: InnerProps) {
  const maxWidth = variant === 'narrow' ? 'max-w-inner-narrow' : 'max-w-inner';

  return <div className={`w-full ${maxWidth} mx-auto px-5 max-md:px-6`}>{children}</div>;
}
