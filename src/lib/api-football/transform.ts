import type { AppearanceData, MatchData, MatchStatus } from '@/types/api-football';

// ApiBody
export type ApiBody<T> = {
  errors: unknown[] | Record<string, string>;
  response: T[];
};

// ApiTeam
type ApiTeam = { id: number; name: string; logo: string };

// ApiMatch
export type ApiMatch = {
  fixture: { id: number; date: string; status: { short: string } };
  league: { id: number; name: string; logo: string; season: number };
  teams: { home: ApiTeam; away: ApiTeam };
  goals: { home: number | null; away: number | null };
};

// ApiMatchPlayers
export type ApiMatchPlayers = {
  team: { id: number };
  players: {
    player: { id: number; name: string; photo: string | null };
    statistics: { games: { minutes: number | null; position: string; substitute: boolean } }[];
  }[];
};

// PlanError
// 現在のプランでは取れないデータを頼んだときのエラー
export class PlanError extends Error {}

// ApiMatchDetail
export type ApiMatchDetail = {
  players: ApiMatchPlayers[];
  lineups: { team: { id: number }; coach: { id: number | null; name: string | null; photo: string | null } }[];
};

// extractResponse
// API-Football は失敗しても HTTP 200（成功）を返すことがあるので、errors の中身で判断する
export function extractResponse<T>({ errors, response }: ApiBody<T>): T[] {
  if ('plan' in errors) throw new PlanError(JSON.stringify(errors));
  if (Object.keys(errors).length > 0) throw new Error(`API-Football のエラー: ${JSON.stringify(errors)}`);

  return response;
}

// toMatchStatus
const FINISHED_STATUSES = ['FT', 'AET', 'PEN'];

export function toMatchStatus(short: string): MatchStatus {
  return FINISHED_STATUSES.includes(short) ? 'FINISHED' : 'UNFINISHED';
}

// toMatch
export function toMatch({ fixture, league, teams, goals }: ApiMatch): MatchData {
  return {
    apiId: fixture.id,
    season: league.season,
    kickoffAt: new Date(fixture.date),
    status: toMatchStatus(fixture.status.short),
    homeScore: goals.home,
    awayScore: goals.away,
    competition: { apiId: league.id, name: league.name, imageUrl: league.logo },
    homeTeam: { apiId: teams.home.id, name: teams.home.name, imageUrl: teams.home.logo },
    awayTeam: { apiId: teams.away.id, name: teams.away.name, imageUrl: teams.away.logo },
  };
}

// toAppearances
export function toAppearances({ players: teams, lineups }: ApiMatchDetail): AppearanceData[] {
  const players = teams.flatMap(({ team, players }) =>
    players.flatMap(({ player, statistics }) => {
      const games = statistics[0]?.games;
      if (!games || games.minutes === null) return [];

      return {
        teamApiId: team.id,
        position: games.position,
        isStarter: !games.substitute,
        minutes: games.minutes,
        player: { apiId: player.id, isCoach: false, name: player.name, imageUrl: player.photo },
      };
    }),
  );

  const coaches = lineups.flatMap(({ team, coach }) => {
    const hasPlayers = players.some(({ teamApiId }) => teamApiId === team.id);
    if (!hasPlayers || coach.id === null || coach.name === null) return [];

    return {
      teamApiId: team.id,
      position: 'C',
      isStarter: true,
      minutes: 0,
      player: { apiId: coach.id, isCoach: true, name: coach.name, imageUrl: coach.photo },
    };
  });

  return [...players, ...coaches];
}
