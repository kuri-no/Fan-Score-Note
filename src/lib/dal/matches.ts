import 'server-only';

import { z } from 'zod';
import { requireUser } from '@/lib/dal/auth';
import { prisma } from '@/lib/prisma';
import { LEAGUE_IDS } from '@/lib/sync';

export const toLeagueSlug = (name: string) => name.toLowerCase().replaceAll(' ', '');

export async function getLatestSeason() {
  const { _max } = await prisma.match.aggregate({
    where: { competition: { apiId: { in: LEAGUE_IDS } } },
    _max: { season: true },
  });

  return _max.season;
}

export async function getTeamWithMatches(teamId: number) {
  await requireUser();

  if (!z.int32().safeParse(teamId).success) return null;

  const season = await getLatestSeason();
  if (season === null) return null;

  const teamSelect = { select: { id: true, name: true, imageUrl: true } };
  const [team, league, matches] = await Promise.all([
    prisma.team.findUnique({ where: { id: teamId }, ...teamSelect }),
    prisma.competition.findFirst({
      where: { apiId: { in: LEAGUE_IDS }, matches: { some: { season, OR: [{ homeTeamId: teamId }, { awayTeamId: teamId }] } } },
      select: { name: true },
    }),
    prisma.match.findMany({
      where: { season, appearances: { some: { teamId } } },
      orderBy: [{ kickoffAt: 'desc' }, { id: 'desc' }],
      select: {
        id: true,
        kickoffAt: true,
        homeScore: true,
        awayScore: true,
        competition: { select: { name: true } },
        homeTeam: teamSelect,
        awayTeam: teamSelect,
      },
    }),
  ]);
  if (!team || !league) return null;

  return { ...team, leagueSlug: toLeagueSlug(league.name), season, matches };
}
