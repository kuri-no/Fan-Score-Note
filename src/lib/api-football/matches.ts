import 'server-only';

import type { MatchData } from '@/types/api-football';
import { fetchApi } from './client';
import { type ApiMatch, toMatch } from './transform';

export async function fetchMatches(competitionApiId: number, season: number): Promise<MatchData[]> {
  const matches = await fetchApi<ApiMatch>('/fixtures', { league: competitionApiId, season });

  return matches.map(toMatch);
}
