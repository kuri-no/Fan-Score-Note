import Link from 'next/link';

type PageLinkProps = {
  href: string;
  text: string;
  blank?: boolean;
  className?: string;
};

export default function PageLink({ href, text, blank, className }: PageLinkProps) {
  return (
    <Link
      href={href}
      className={`font-bold text-primary transition-opacity duration-400 ease-base hover:opacity-80 ${className ?? ''}`}
      {...(blank ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {text}
    </Link>
  );
}
