'use client';

import { type ReactNode, useState } from 'react';
import PageButton from '@/components/button/PageButton';

type MoreButtonProps = {
  children: ReactNode;
};

export default function MoreButton({ children }: MoreButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (isOpen) return children;

  return <PageButton text="もっと見る" onClick={() => setIsOpen(true)} className="mt-6 mx-auto" />;
}
