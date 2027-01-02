import Image from 'next/image';
import Link from 'next/link';
import { getScoreColor } from '@/utils/rating';

type PlayerCardProps = {
  href: string;
  name: string;
  imageUrl: string | null;
  score?: number;
};

export default function PlayerCard({ href, name, imageUrl, score }: PlayerCardProps) {
  return (
    <Link
      href={href}
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-3 p-4 border border-bg-deep rounded-base bg-white transition-colors duration-400 ease-base hover:border-primary hover:bg-primary"
    >
      <div className="size-8 rounded-full bg-bg-dark overflow-hidden">
        {imageUrl && <Image src={imageUrl} className="size-full object-cover" width={32} height={32} alt="" unoptimized />}
      </div>
      <p className="font-bold font-en transition-colors duration-400 ease-base group-hover:text-white">{name}</p>
      {score !== undefined && (
        <div className="flex items-center gap-2">
          <p className={`px-2 py-1 rounded-full ${getScoreColor(score)} text-sm font-bold font-en text-white`}>{score.toFixed(1)}</p>
          <p className="px-2 py-1 rounded-full bg-primary-pale text-xs font-bold text-primary">採点済み</p>
        </div>
      )}
    </Link>
  );
}
