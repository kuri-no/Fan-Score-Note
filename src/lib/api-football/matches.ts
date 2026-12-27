import 'server-only';

import type { MatchData } from '@/types/api-football';
import { fetchApi } from './client';
import { type ApiMatch, toMatch } from './transform';

export async function fetchMatches(competitionApiId: number, season: number): Promise<MatchData[]> {
  const matches = await fetchApi<ApiMatch>('/fixtures', { league: competitionApiId, season });

  return matches.map(toMatch);
}

// 大会の年度の一覧を、新しい順に取得する。今のプランでは試合を取れない年度も含まれる
export async function fetchSeasons(competitionApiId: number): Promise<number[]> {
  const leagues = await fetchApi<{ seasons: { year: number }[] }>('/leagues', { id: competitionApiId });

  return leagues.flatMap(({ seasons }) => seasons.map(({ year }) => year)).sort((a, b) => b - a);
}
