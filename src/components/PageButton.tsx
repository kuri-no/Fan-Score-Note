import Link from 'next/link';

type PageButtonProps = {
  href?: string;
  text: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
};

const className = 'font-bold text-primary transition-opacity duration-400 ease-base hover:opacity-80';

export default function PageButton({ href, text, type = 'button', onClick }: PageButtonProps) {
  if (href) {
    return (
      <Link href={href} className={className}>
        {text}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={className}>
      {text}
    </button>
  );
}
