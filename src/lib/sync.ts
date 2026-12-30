import 'server-only';

import { setTimeout } from 'node:timers/promises';
import { fetchMatches, fetchSeasons } from '@/lib/api-football/matches';
import { fetchAppearances } from '@/lib/api-football/players';
import { PlanError } from '@/lib/api-football/transform';
import { prisma } from '@/lib/prisma';
import type { MatchData } from '@/types/api-football';

// リーグ
export const LEAGUE_IDS = [
  39, // プレミアリーグ
  140, // ラ・リーガ
  135, // セリエA
  78, // ブンデスリーガ
  61, // リーグ・アン
];

// カップ戦
const CUP_IDS = [
  2, // チャンピオンズリーグ
  3, // ヨーロッパリーグ
  848, // カンファレンスリーグ
  45, // FAカップ
  48, // カラバオカップ
  143, // コパ・デル・レイ
  556, // スーペルコパ
  137, // コッパ・イタリア
  81, // DFBポカール
  66, // クープ・ドゥ・フランス
];

// 1 回の同期で出場選手を取得する試合の数（無料は 5、Pro は 100 が目安）
const MAX_MATCHES = 5;

// リクエストの間隔（ミリ秒。無料は 7000、Pro は 250 が目安）
const INTERVAL_MS = 7000;

export async function sync() {
  const season = await findLatestSeason();
  const { matches, leagueTeamApiIds } = await fetchAllMatches(season);
  const savedMatches = await saveMatches(matches);
  const syncedPlayers = await syncPlayers(season, leagueTeamApiIds);

  return { ...savedMatches, ...syncedPlayers };
}

// 今のプランで試合データを取れる、一番新しい年度を探す
async function findLatestSeason() {
  const seasons = await fetchSeasons(LEAGUE_IDS[0]);

  for (const season of seasons) {
    await setTimeout(INTERVAL_MS);
    try {
      const matches = await fetchMatches(LEAGUE_IDS[0], season);
      if (matches.length > 0) return season;
    } catch (error) {
      // プランの制限なら 1 つ前の年度を試す。それ以外のエラー（回数の上限など）は同期を止める
      if (!(error instanceof PlanError)) throw error;
    }
  }

  throw new Error('試合データを取得できる年度がありません');
}

// 全大会の試合を取得する。途中で失敗したら、何も保存せずに終わる
async function fetchAllMatches(season: number) {
  const fetchByCompetitions = async (ids: number[]) => {
    const matches: MatchData[] = [];
    for (const id of ids) {
      matches.push(...(await fetchMatches(id, season)));
      await setTimeout(INTERVAL_MS);
    }
    return matches;
  };

  const leagueMatches = await fetchByCompetitions(LEAGUE_IDS);
  const cupMatches = await fetchByCompetitions(CUP_IDS);

  // カップ戦は、リーグのチームが出る試合だけを残す（下部クラブ同士の試合は画面に出ないため）
  const leagueTeamApiIds = new Set(leagueMatches.flatMap(match => [match.homeTeam.apiId, match.awayTeam.apiId]));
  const targetCupMatches = cupMatches.filter(match => leagueTeamApiIds.has(match.homeTeam.apiId) || leagueTeamApiIds.has(match.awayTeam.apiId));

  return { matches: [...leagueMatches, ...targetCupMatches], leagueTeamApiIds };
}

// 1 件ずつ upsert すると時間がかかるので、新しい試合はまとめて追加し、変わった試合だけを更新する
async function saveMatches(matches: MatchData[]) {
  const competitions = matches.map(match => match.competition);
  const teams = matches.flatMap(match => [match.homeTeam, match.awayTeam]);
  await prisma.competition.createMany({ data: competitions, skipDuplicates: true });
  await prisma.team.createMany({ data: teams, skipDuplicates: true });

  const competitionIds = toIdMap(await prisma.competition.findMany({ select: { id: true, apiId: true } }));
  const teamIds = toIdMap(await prisma.team.findMany({ select: { id: true, apiId: true } }));

  const { count: createdMatches } = await prisma.match.createMany({
    data: matches.map(({ competition, homeTeam, awayTeam, ...match }) => ({
      ...match,
      competitionId: getId(competitionIds, competition.apiId),
      homeTeamId: getId(teamIds, homeTeam.apiId),
      awayTeamId: getId(teamIds, awayTeam.apiId),
    })),
    skipDuplicates: true,
  });

  const savedMatches = await prisma.match.findMany({ where: { apiId: { in: matches.map(match => match.apiId) } } });
  const savedByApiId = new Map(savedMatches.map(match => [match.apiId, match]));

  let updatedMatches = 0;
  for (const { apiId, kickoffAt, status, homeScore, awayScore } of matches) {
    const saved = savedByApiId.get(apiId);
    const isSame =
      saved?.kickoffAt.getTime() === kickoffAt.getTime() && saved.status === status && saved.homeScore === homeScore && saved.awayScore === awayScore;
    if (isSame) continue;

    await prisma.match.update({ where: { apiId }, data: { kickoffAt, status, homeScore, awayScore } });
    updatedMatches++;
  }

  return { createdMatches, updatedMatches };
}

// 終了した試合のうち、出場選手と監督が未取得の試合を新しい順に取得する
async function syncPlayers(season: number, leagueTeamApiIds: Set<number>) {
  const targets = await prisma.match.findMany({
    where: { season, status: 'FINISHED', playersSyncedAt: null },
    orderBy: [{ kickoffAt: 'desc' }, { id: 'desc' }],
    take: MAX_MATCHES,
    select: { id: true, apiId: true },
  });
  const teamIds = toIdMap(await prisma.team.findMany({ select: { id: true, apiId: true } }));

  let syncedMatches = 0;
  for (const match of targets) {
    const allAppearances = await fetchAppearances(match.apiId);
    await setTimeout(INTERVAL_MS);

    // 採点できるのはリーグのチームの選手だけなので、相手が下部クラブなどのときは相手の選手を保存しない
    const appearances = allAppearances.filter(({ teamApiId }) => leagueTeamApiIds.has(teamApiId));

    // データがまだない試合は未取得のまま残し、次の同期で取り直す
    if (appearances.length === 0) continue;

    await prisma.player.createMany({ data: appearances.map(({ player }) => player), skipDuplicates: true });
    const players = await prisma.player.findMany({
      where: { apiId: { in: appearances.map(({ player }) => player.apiId) } },
      select: { id: true, apiId: true, isCoach: true },
    });
    const playerIds = toIdMap(players.filter(({ isCoach }) => !isCoach));
    const coachIds = toIdMap(players.filter(({ isCoach }) => isCoach));

    await prisma.appearance.createMany({
      data: appearances.map(({ teamApiId, player, ...appearance }) => ({
        ...appearance,
        matchId: match.id,
        playerId: getId(player.isCoach ? coachIds : playerIds, player.apiId),
        teamId: getId(teamIds, teamApiId),
      })),
      skipDuplicates: true,
    });

    // 取得済みの印は最後に付ける。途中で失敗しても、次の同期で同じ試合をやり直せる
    await prisma.match.update({ where: { id: match.id }, data: { playersSyncedAt: new Date() } });
    syncedMatches++;
  }

  return { syncedMatches, emptyMatches: targets.length - syncedMatches };
}

// API の ID から DB の ID を引く表を作る
function toIdMap(rows: { id: number; apiId: number }[]) {
  return new Map(rows.map(row => [row.apiId, row.id]));
}

function getId(ids: Map<number, number>, apiId: number): number {
  const id = ids.get(apiId);
  if (id === undefined) throw new Error(`DB に API の ID ${apiId} のデータがありません`);

  return id;
}
