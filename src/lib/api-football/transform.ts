import type { AppearanceData, MatchData, MatchStatus } from './types';

// API-Football のレスポンスの型（使う項目だけ）

// エラーがないときは errors が空の配列、あるときはオブジェクトになる
export type ApiBody<T> = {
  errors: unknown[] | Record<string, string>;
  response: T[];
};

type ApiTeam = { id: number; name: string; logo: string };

// GET /fixtures
export type ApiFixture = {
  fixture: { id: number; date: string; status: { short: string } };
  league: { id: number; name: string; logo: string; season: number };
  teams: { home: ApiTeam; away: ApiTeam };
  goals: { home: number | null; away: number | null };
};

// GET /fixtures/players（チームごとに 1 件）
export type ApiFixturePlayers = {
  team: { id: number };
  players: {
    player: { id: number; name: string; photo: string | null };
    statistics: { games: { minutes: number | null; position: string; substitute: boolean } }[];
  }[];
};

// FT: 90 分で終了、AET: 延長で終了、PEN: PK 戦で終了
const FINISHED_STATUSES = ['FT', 'AET', 'PEN'];

export function toMatchStatus(short: string): MatchStatus {
  return FINISHED_STATUSES.includes(short) ? 'FINISHED' : 'UNFINISHED';
}

// プランの制限などのエラーは HTTP 200 で返るため、errors の中身で判定する
export function extractResponse<T>(body: ApiBody<T>): T[] {
  if (Object.keys(body.errors).length > 0) {
    throw new Error(`API-Football がエラーを返しました: ${JSON.stringify(body.errors)}`);
  }

  return body.response;
}

export function toMatch({ fixture, league, teams, goals }: ApiFixture): MatchData {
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

// 出場しなかった控えの選手（minutes が null）は除く
export function toAppearances(teams: ApiFixturePlayers[]): AppearanceData[] {
  return teams.flatMap(({ team, players }) =>
    players.flatMap(({ player, statistics }) => {
      const games = statistics[0]?.games;
      if (!games || games.minutes === null) return [];

      return {
        teamApiId: team.id,
        position: games.position,
        isStarter: !games.substitute,
        minutes: games.minutes,
        player: { apiId: player.id, name: player.name, imageUrl: player.photo },
      };
    }),
  );
}
