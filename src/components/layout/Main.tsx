import type { ReactNode } from 'react';

type MainProps = {
  children: ReactNode;
  variant?: 'center';
};

const variantClass = {
  center: 'grid min-h-dvh content-center',
};

export default function Main({ children, variant }: MainProps) {
  return <main className={`py-20 max-md:py-12 ${variant ? variantClass[variant] : ''}`}>{children}</main>;
}
