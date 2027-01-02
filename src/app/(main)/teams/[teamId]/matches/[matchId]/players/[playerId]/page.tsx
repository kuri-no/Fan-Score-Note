import Image from 'next/image';
import { notFound } from 'next/navigation';
import BackLink from '@/components/BackLink';
import RatingForm from '@/components/form/RatingForm';
import Inner from '@/components/layout/Inner';
import { getRating } from '@/lib/dal/rating';
import { formatDate } from '@/utils/dateFormat';

type RatingProps = {
  params: Promise<{ teamId: string; matchId: string; playerId: string }>;
};

export default async function Rating({ params }: RatingProps) {
  const { teamId, matchId, playerId } = await params;
  const rating = await getRating(Number(teamId), Number(matchId), Number(playerId));
  if (!rating) notFound();

  const { team, match, player } = rating;
  const { homeTeam, awayTeam, homeScore, awayScore, kickoffAt, competition } = match;

  return (
    <Inner variant="narrow">
      <BackLink href={`/teams/${team.id}/matches/${match.id}/`} text="試合に戻る" />

      <div className="mt-8">
        <div className="grid gap-2 p-4 rounded-base bg-bg-dark text-primary-dark max-md:p-3">
          <div className="grid grid-cols-[auto_auto] items-center gap-2 w-fit">
            <p className="text-sm font-bold font-en">{competition.name}</p>
            <p className="text-xs text-muted">{formatDate(kickoffAt, 'YYYY/MM/DD（ddd） HH:mm')}</p>
          </div>
          <div className="grid grid-cols-[auto_auto_auto] items-center gap-2 w-fit">
            <div className="flex items-center gap-2">
              <Image src={homeTeam.imageUrl} className="size-8 object-contain max-md:size-6" width={32} height={32} alt="" unoptimized />
              <p className="text-sm font-semibold font-en max-md:text-xs">{homeTeam.name}</p>
            </div>
            <p className="font-bold font-en whitespace-nowrap">
              {homeScore} - {awayScore}
            </p>
            <div className="flex items-center gap-2">
              <Image src={awayTeam.imageUrl} className="size-8 object-contain max-md:size-6" width={32} height={32} alt="" unoptimized />
              <p className="text-sm font-semibold font-en max-md:text-xs">{awayTeam.name}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6 max-md:mt-4">
          <div className="shrink-0 size-12 rounded-full bg-bg-dark overflow-hidden">
            {player.imageUrl && <Image src={player.imageUrl} className="size-full object-cover" width={48} height={48} alt="" unoptimized />}
          </div>
          <div>
            <p className="text-xl leading-tight font-bold font-en text-primary-dark">{player.name}</p>
            <p className="mt-1 text-xs font-semibold font-en text-muted">{team.name}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 max-md:mt-6">
        <h1 className="text-2xl font-bold text-primary-dark">採点する</h1>
        <RatingForm teamId={team.id} matchId={match.id} playerId={player.id} defaultValues={rating.rating} />
      </div>
    </Inner>
  );
}
