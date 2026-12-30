import Image from 'next/image';
import Link from 'next/link';

type TeamCardProps = {
  href: string;
  text: string;
  src: string;
};

export default function TeamCard({ href, text, src }: TeamCardProps) {
  return (
    <Link
      href={href}
      className="group grid grid-rows-[auto_1fr] justify-items-center gap-3 px-4 py-8 border border-bg-deep rounded-base bg-white transition-colors duration-400 ease-base hover:border-primary hover:bg-primary"
    >
      <div className="grid place-items-center size-12 rounded-full bg-primary-pale">
        <Image src={src} className="size-8 object-contain" width={32} height={32} alt="" unoptimized />
      </div>
      <p className="text-center text-sm font-bold font-en text-primary-dark transition-colors duration-400 ease-base group-hover:text-white">
        {text}
      </p>
    </Link>
  );
}
