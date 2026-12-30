import Image from 'next/image';
import Link from 'next/link';

type BackLinkProps = {
  href: string;
  text: string;
};

export default function BackLink({ href, text }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-1 w-fit text-sm font-medium text-primary transition-opacity duration-400 ease-base hover:opacity-80"
    >
      <Image src="/arrow-back.svg" className="translate-y-0.5" width={14} height={8} alt="" />
      {text}
    </Link>
  );
}
