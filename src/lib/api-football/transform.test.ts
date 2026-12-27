import { describe, expect, test } from 'vitest';
import { type ApiMatch, type ApiMatchPlayers, extractResponse, PlanError, toAppearances, toMatch, toMatchStatus } from './transform';

// ApiMatch
const apiMatch: ApiMatch = {
  fixture: { id: 1208021, date: '2024-08-16T19:00:00+00:00', status: { short: 'FT' } },
  league: { id: 39, name: 'Premier League', logo: 'https://media.api-sports.io/football/leagues/39.png', season: 2024 },
  teams: {
    home: { id: 33, name: 'Manchester United', logo: 'https://media.api-sports.io/football/teams/33.png' },
    away: { id: 36, name: 'Fulham', logo: 'https://media.api-sports.io/football/teams/36.png' },
  },
  goals: { home: 1, away: 0 },
};

// createPlayer
function createPlayer(id: number, minutes: number | null, substitute: boolean): ApiMatchPlayers['players'][number] {
  return {
    player: { id, name: `選手${id}`, photo: `https://media.api-sports.io/football/players/${id}.png` },
    statistics: [{ games: { minutes, position: 'M', substitute } }],
  };
}

// extractResponse
describe('extractResponse', () => {
  test('errors が空の配列なら response を返す', () => {
    expect(extractResponse({ errors: [], response: [1, 2] })).toEqual([1, 2]);
  });

  test('errors がオブジェクトなら、理由を含むエラーを投げる', () => {
    const body = { errors: { plan: 'Free plans do not have access to this season' }, response: [] };

    expect(() => extractResponse(body)).toThrow('Free plans do not have access to this season');
  });

  test('プランの制限だけを PlanError として区別する', () => {
    expect(() => extractResponse({ errors: { plan: '制限' }, response: [] })).toThrow(PlanError);
    expect(() => extractResponse({ errors: { requests: '回数の上限' }, response: [] })).not.toThrow(PlanError);
  });
});

// toMatchStatus
describe('toMatchStatus', () => {
  test.each(['FT', 'AET', 'PEN'])('%s は終了', short => {
    expect(toMatchStatus(short)).toBe('FINISHED');
  });

  test.each(['NS', 'TBD', '1H', 'HT', '2H', 'PST', 'CANC'])('%s は終了していない', short => {
    expect(toMatchStatus(short)).toBe('UNFINISHED');
  });
});

// toMatch
describe('toMatch', () => {
  test('終了した試合を、大会とチームを含む自前の型に変換する', () => {
    expect(toMatch(apiMatch)).toEqual({
      apiId: 1208021,
      season: 2024,
      kickoffAt: new Date('2024-08-16T19:00:00Z'),
      status: 'FINISHED',
      homeScore: 1,
      awayScore: 0,
      competition: { apiId: 39, name: 'Premier League', imageUrl: 'https://media.api-sports.io/football/leagues/39.png' },
      homeTeam: { apiId: 33, name: 'Manchester United', imageUrl: 'https://media.api-sports.io/football/teams/33.png' },
      awayTeam: { apiId: 36, name: 'Fulham', imageUrl: 'https://media.api-sports.io/football/teams/36.png' },
    });
  });

  test('開始前の試合は、スコアが null のままになる', () => {
    const match = toMatch({
      ...apiMatch,
      fixture: { ...apiMatch.fixture, status: { short: 'NS' } },
      goals: { home: null, away: null },
    });

    expect(match).toMatchObject({ status: 'UNFINISHED', homeScore: null, awayScore: null });
  });
});

// toAppearances
describe('toAppearances', () => {
  test('先発と途中出場だけを残し、出場しなかった控えを除く', () => {
    const appearances = toAppearances([
      { team: { id: 33 }, players: [createPlayer(1, 90, false), createPlayer(2, 1, true), createPlayer(3, null, true)] },
      { team: { id: 36 }, players: [createPlayer(4, 90, false)] },
    ]);

    expect(appearances).toEqual([
      expect.objectContaining({ teamApiId: 33, isStarter: true, minutes: 90, player: expect.objectContaining({ apiId: 1 }) }),
      expect.objectContaining({ teamApiId: 33, isStarter: false, minutes: 1, player: expect.objectContaining({ apiId: 2 }) }),
      expect.objectContaining({ teamApiId: 36, isStarter: true, minutes: 90, player: expect.objectContaining({ apiId: 4 }) }),
    ]);
  });

  test('試合直後でデータが空なら、空の配列を返す', () => {
    expect(toAppearances([])).toEqual([]);
  });
});
