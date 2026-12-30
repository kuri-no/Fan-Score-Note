import Image from 'next/image';
import { notFound } from 'next/navigation';
import BackLink from '@/components/BackLink';
import MoreButton from '@/components/button/MoreButton';
import Inner from '@/components/layout/Inner';
import MatchCard from '@/components/MatchCard';
import { getTeamWithMatches } from '@/lib/dal/matches';

const INITIAL_COUNT = 20;

type TeamDetailProps = {
  params: Promise<{ teamId: string }>;
};

export default async function TeamDetail({ params }: TeamDetailProps) {
  const { teamId } = await params;
  const team = await getTeamWithMatches(Number(teamId));
  if (!team) notFound();

  const matchItems = team.matches.map(({ id, kickoffAt, competition, homeTeam, awayTeam, homeScore, awayScore }) => {
    const isHome = homeTeam.id === team.id;

    return (
      <li key={id}>
        <MatchCard
          href={`/teams/${team.id}/matches/${id}/`}
          kickoffAt={kickoffAt}
          competition={competition.name}
          opponent={isHome ? awayTeam : homeTeam}
          isHome={isHome}
          score={`${homeScore} - ${awayScore}`}
        />
      </li>
    );
  });

  return (
    <Inner>
      <BackLink href={`/teams/?league=${team.leagueSlug}`} text="チーム一覧" />

      <div className="flex items-center gap-4 mt-8">
        <div className="grid place-items-center shrink-0 size-16 rounded-full">
          <Image src={team.imageUrl} className="size-16 object-contain" width={64} height={64} alt="" unoptimized />
        </div>
        <div>
          <h1 className="text-3xl leading-tight font-bold font-en text-primary-dark max-md:text-2xl">{team.name}</h1>
          <p className="mt-1 text-sm text-muted">
            {team.season}-{String(team.season + 1).slice(-2)} シーズン
          </p>
        </div>
      </div>

      {matchItems.length > 0 ? (
        <div className="mt-6">
          <ul className="grid gap-2">{matchItems.slice(0, INITIAL_COUNT)}</ul>
          {matchItems.length > INITIAL_COUNT && (
            <MoreButton>
              <ul className="grid gap-2 mt-2">{matchItems.slice(INITIAL_COUNT)}</ul>
            </MoreButton>
          )}
        </div>
      ) : (
        <p className="mt-6 text-muted">試合のデータがまだありません</p>
      )}
    </Inner>
  );
}
