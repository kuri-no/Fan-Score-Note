import 'server-only';

import type { AppearanceData } from '@/types/api-football';
import { fetchApi } from './client';
import { type ApiMatchPlayers, toAppearances } from './transform';

export async function fetchAppearances(matchApiId: number): Promise<AppearanceData[]> {
  const teams = await fetchApi<ApiMatchPlayers>('/fixtures/players', { fixture: matchApiId });

  return toAppearances(teams);
}
