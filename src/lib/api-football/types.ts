// アプリで使う自前の型。API-Football のレスポンスの形は、このフォルダの外に出さない

// 採点できるか（終了したか）だけを区別する。開始前、試合中、延期などはすべて UNFINISHED
export type MatchStatus = 'FINISHED' | 'UNFINISHED';

export type CompetitionData = {
  apiId: number;
  name: string;
  imageUrl: string;
};

export type TeamData = {
  apiId: number;
  name: string;
  imageUrl: string;
};

export type MatchData = {
  apiId: number;
  season: number;
  kickoffAt: Date;
  status: MatchStatus;
  homeScore: number | null;
  awayScore: number | null;
  competition: CompetitionData;
  homeTeam: TeamData;
  awayTeam: TeamData;
};

// その試合に 1 分でも出場した選手
export type AppearanceData = {
  teamApiId: number;
  position: string;
  isStarter: boolean;
  minutes: number;
  player: {
    apiId: number;
    name: string;
    imageUrl: string | null;
  };
};
