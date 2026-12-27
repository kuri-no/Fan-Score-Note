import 'server-only';

import { type ApiBody, extractResponse } from './transform';

const BASE_URL = 'https://v3.football.api-sports.io';

export async function fetchApi<T>(path: string, params: Record<string, number>): Promise<T[]> {
  const apiKey = process.env.API_FOOTBALL_KEY;
  if (!apiKey) throw new Error('環境変数 API_FOOTBALL_KEY が設定されていません');

  const url = new URL(path, BASE_URL);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, String(value));

  const res = await fetch(url, { headers: { 'x-apisports-key': apiKey } });

  if (res.status === 429) throw new Error('API-Football のリクエスト回数の上限に達しました');
  if (!res.ok) throw new Error(`API-Football の呼び出しに失敗しました（HTTP ${res.status}）`);

  const body: ApiBody<T> = await res.json();
  return extractResponse(body);
}
