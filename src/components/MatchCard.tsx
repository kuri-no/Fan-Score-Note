import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '@/utils/dateFormat';

type MatchCardProps = {
  href: string;
  kickoffAt: Date;
  competition: string;
  opponent: { name: string; imageUrl: string };
  isHome: boolean;
  score: string;
};

export default function MatchCard({ href, kickoffAt, competition, opponent, isHome, score }: MatchCardProps) {
  return (
    <Link
      href={href}
      className="group grid gap-2 p-4 border border-bg-deep rounded-base bg-white transition-colors duration-400 ease-base hover:border-primary hover:bg-primary"
    >
      <div className="flex flex-wrap items-center gap-x-2">
        <p className="text-xs font-bold transition-colors duration-400 ease-base group-hover:text-white">
          {formatDate(kickoffAt, 'MM/DD（ddd） HH:mm')}
        </p>
        <p className="text-xs text-muted transition-colors duration-400 ease-base group-hover:text-white">{competition}</p>
      </div>
      <div className="grid grid-cols-[auto_auto_1fr_auto] items-center gap-2">
        <Image src={opponent.imageUrl} className="size-8 object-contain" width={32} height={32} alt="" unoptimized />
        <p className="text-sm font-bold font-en transition-colors duration-400 ease-base group-hover:text-white">{opponent.name}</p>
        <p className="grid place-items-center size-6 rounded-sm bg-bg-dark text-xs font-bold font-en text-muted">{isHome ? 'H' : 'A'}</p>
        <p className="text-xl font-bold font-en whitespace-nowrap transition-colors duration-400 ease-base group-hover:text-white">{score}</p>
      </div>
    </Link>
  );
}
