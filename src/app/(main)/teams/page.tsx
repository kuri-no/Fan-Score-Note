import LeagueSelect from '@/components/LeagueSelect';
import Inner from '@/components/layout/Inner';
import TeamCard from '@/components/TeamCard';
import { getTeamsByLeague } from '@/lib/dal/teams';

type TeamsProps = {
  searchParams: Promise<{ league?: string | string[] }>;
};

export default async function Teams({ searchParams }: TeamsProps) {
  const { league: leagueSlug } = await searchParams;
  const leagues = await getTeamsByLeague();
  const selectedLeague = leagues.find(({ slug }) => slug === leagueSlug) ?? leagues[0];

  return (
    <Inner>
      <h1 className="text-[32px] leading-tight font-bold text-primary-dark">チームを選ぶ</h1>
      <p className="mt-2 text-muted">採点したい試合のチームを選んでください</p>

      {selectedLeague && (
        <>
          <div className="mt-6">
            <LeagueSelect leagues={leagues.map(({ slug, name }) => ({ slug, name }))} selectedSlug={selectedLeague.slug} />
          </div>

          <ul className="grid grid-cols-4 gap-3 mt-3 max-md:grid-cols-2">
            {selectedLeague.teams.map(({ id, name, imageUrl }) => (
              <li key={id} className="grid">
                <TeamCard href={`/teams/${id}/`} text={name} src={imageUrl} />
              </li>
            ))}
          </ul>
        </>
      )}
    </Inner>
  );
}
