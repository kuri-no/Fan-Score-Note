import Link from 'next/link';

type PageButtonProps = {
  href?: string;
  text: string;
  variant?: 'full';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
};

export default function PageButton({ href, text, variant, className, type = 'button', disabled, onClick }: PageButtonProps) {
  const width = variant === 'full' ? 'w-full' : 'w-fit';
  const buttonClassName = `grid h-11 ${width} place-items-center rounded-sm bg-primary px-3 text-sm font-bold text-white transition-colors duration-400 ease-base hover:bg-primary-dark disabled:opacity-50 ${className ?? ''}`;

  if (href) {
    return (
      <Link href={href} className={buttonClassName}>
        {text}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={buttonClassName}>
      {text}
    </button>
  );
}
