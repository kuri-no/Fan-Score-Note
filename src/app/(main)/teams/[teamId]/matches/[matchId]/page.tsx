import Image from 'next/image';
import { notFound } from 'next/navigation';
import BackLink from '@/components/BackLink';
import Inner from '@/components/layout/Inner';
import PlayerCard from '@/components/PlayerCard';
import { getMatchWithPlayers } from '@/lib/dal/matches';
import { formatDate } from '@/utils/dateFormat';

const POSITIONS = [
  { key: 'C', label: '監督' },
  { key: 'F', label: 'フォワード' },
  { key: 'M', label: 'ミッドフィルダー' },
  { key: 'D', label: 'ディフェンダー' },
  { key: 'G', label: 'ゴールキーパー' },
];

type MatchDetailProps = {
  params: Promise<{ teamId: string; matchId: string }>;
};

export default async function MatchDetail({ params }: MatchDetailProps) {
  const { teamId, matchId } = await params;
  const match = await getMatchWithPlayers(Number(matchId), Number(teamId));
  if (!match) notFound();

  const { homeTeam, awayTeam, homeScore, awayScore, kickoffAt, competition } = match;

  return (
    <Inner>
      <BackLink href={`/teams/${match.team.id}/`} text={`${match.team.name} の試合一覧`} />

      <div className="grid justify-items-center mt-8 p-6 border border-bg-deep rounded-base bg-white max-md:px-4">
        <h1 className="sr-only">
          {homeTeam.name} 対 {awayTeam.name}
        </h1>
        <p className="text-sm font-bold font-en">{competition.name}</p>
        <p className="mt-1 text-xs text-muted">{formatDate(kickoffAt, 'YYYY/MM/DD（ddd） HH:mm')}</p>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6 w-full max-w-md mt-4 max-md:gap-3">
          <div className="grid justify-items-center gap-2">
            <Image src={homeTeam.imageUrl} className="size-12 object-contain" width={48} height={48} alt="" unoptimized />
            <p className="text-center text-sm font-bold font-en">{homeTeam.name}</p>
          </div>
          <p className="text-3xl font-bold font-en max-md:text-3xl">
            {homeScore} - {awayScore}
          </p>
          <div className="grid justify-items-center gap-2">
            <Image src={awayTeam.imageUrl} className="size-12 object-contain" width={48} height={48} alt="" unoptimized />
            <p className="text-center text-sm font-bold font-en">{awayTeam.name}</p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold text-primary-dark max-md:text-xl">メンバーを選ぶ</h2>
        {POSITIONS.map(({ key, label }) => {
          const players = match.players.filter(({ position }) => position === key);
          if (players.length === 0) return null;

          return (
            <section key={key} className="mt-4">
              <h3 className="text-sm font-bold text-muted">{label}</h3>
              <ul className="grid gap-2 mt-2">
                {players.map(({ id, name, imageUrl }) => (
                  <li key={id}>
                    {/* TODO: score は仮の値（FW だけ採点済み）。チケット 15 で自分の採点に置き換える */}
                    <PlayerCard
                      href={`/teams/${match.team.id}/matches/${match.id}/players/${id}/`}
                      name={name}
                      imageUrl={imageUrl}
                      score={key === 'F' ? 8 : undefined}
                    />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </Inner>
  );
}
