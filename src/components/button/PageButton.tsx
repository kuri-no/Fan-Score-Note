import Link from 'next/link';
import Spinner from '@/components/button/Spinner';

type PageButtonProps = {
  href?: string;
  text: string;
  variant?: 'full';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
};

export default function PageButton({ href, text, variant, className, type = 'button', disabled, loading, onClick }: PageButtonProps) {
  const width = variant === 'full' ? 'w-full' : 'w-fit';
  const buttonClassName = `grid h-11 ${width} grid-flow-col place-content-center items-center gap-2 rounded-sm bg-primary px-3 text-sm font-bold text-white transition-colors duration-400 ease-base hover:bg-primary-dark disabled:bg-primary-pale disabled:text-muted ${className ?? ''}`;

  if (href) {
    return (
      <Link href={href} className={buttonClassName}>
        {text}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled || loading} aria-busy={loading} onClick={onClick} className={buttonClassName}>
      {loading && <Spinner />}
      {text}
    </button>
  );
}
