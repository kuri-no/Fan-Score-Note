import type { ReactNode } from 'react';

type MainProps = {
  children: ReactNode;
  variant?: 'center';
};

const variantClass = {
  center: 'grid content-center min-h-dvh',
};

export default function Main({ children, variant }: MainProps) {
  return <main className={`${variant ? variantClass[variant] : ''} grow py-16 max-md:py-8`}>{children}</main>;
}
