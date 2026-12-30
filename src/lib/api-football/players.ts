import 'server-only';

import type { AppearanceData } from '@/types/api-football';
import { fetchApi } from './client';
import { type ApiMatchDetail, toAppearances } from './transform';

export async function fetchAppearances(matchApiId: number): Promise<AppearanceData[]> {
  const [match] = await fetchApi<ApiMatchDetail>('/fixtures', { id: matchApiId });

  return match ? toAppearances(match) : [];
}
