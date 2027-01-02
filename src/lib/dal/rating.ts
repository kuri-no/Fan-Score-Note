import 'server-only';

import { z } from 'zod';
import { requireUser } from '@/lib/dal/auth';
import { teamSelect } from '@/lib/dal/matches';
import { prisma } from '@/lib/prisma';
import type { RatingInput } from '@/lib/validation/rating';

export async function getAppearance(teamId: number, matchId: number, playerId: number) {
  await requireUser();

  if (![teamId, matchId, playerId].every(id => z.int32().safeParse(id).success)) return null;

  return prisma.appearance.findUnique({
    where: { matchId_playerId: { matchId, playerId }, teamId },
    select: {
      position: true,
      team: teamSelect,
      player: { select: { id: true, name: true, imageUrl: true } },
      match: {
        select: {
          id: true,
          kickoffAt: true,
          homeScore: true,
          awayScore: true,
          competition: { select: { name: true } },
          homeTeam: teamSelect,
          awayTeam: teamSelect,
        },
      },
    },
  });
}

export async function getRating(teamId: number, matchId: number, playerId: number) {
  const userId = await requireUser();

  const appearance = await getAppearance(teamId, matchId, playerId);
  if (!appearance) return null;

  const rating = await prisma.rating.findUnique({
    where: { userId_playerId_matchId: { userId, playerId, matchId } },
    select: { score: true, attack: true, defense: true, comment: true },
  });

  return { ...appearance, rating };
}

export async function upsertRating(matchId: number, playerId: number, { score, attack, defense, comment }: RatingInput) {
  const userId = await requireUser();

  await prisma.rating.upsert({
    where: { userId_playerId_matchId: { userId, playerId, matchId } },
    create: { userId, playerId, matchId, score, attack, defense, comment },
    update: { score, attack, defense, comment },
  });
}
