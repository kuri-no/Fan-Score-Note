import 'server-only';

import { requireUser } from '@/lib/dal/auth';
import { getLatestSeason, toLeagueSlug } from '@/lib/dal/matches';
import { prisma } from '@/lib/prisma';
import { LEAGUE_IDS } from '@/lib/sync';

export async function getTeamsByLeague() {
  await requireUser();

  const season = await getLatestSeason();
  if (season === null) return [];

  // 入れ替え戦のみ出場したチームは除外
  const leagueTeams = await prisma.match.groupBy({
    by: ['competitionId', 'homeTeamId'],
    where: { competition: { apiId: { in: LEAGUE_IDS } }, season },
    having: { homeTeamId: { _count: { gt: 1 } } },
  });

  const [leagues, teams] = await Promise.all([
    prisma.competition.findMany({ where: { apiId: { in: LEAGUE_IDS } }, select: { id: true, apiId: true, name: true } }),
    prisma.team.findMany({
      where: { id: { in: leagueTeams.map(({ homeTeamId }) => homeTeamId) } },
      orderBy: { name: 'asc' },
      select: { id: true, name: true, imageUrl: true },
    }),
  ]);

  return leagues
    .sort((a, b) => LEAGUE_IDS.indexOf(a.apiId) - LEAGUE_IDS.indexOf(b.apiId))
    .map(({ id, name }) => {
      const teamIds = new Set(leagueTeams.filter(({ competitionId }) => competitionId === id).map(({ homeTeamId }) => homeTeamId));
      return { id, name, slug: toLeagueSlug(name), teams: teams.filter(team => teamIds.has(team.id)) };
    });
}
