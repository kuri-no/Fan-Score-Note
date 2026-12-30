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

export type AppearanceData = {
  teamApiId: number;
  position: string;
  isStarter: boolean;
  minutes: number;
  player: {
    apiId: number;
    isCoach: boolean;
    name: string;
    imageUrl: string | null;
  };
};
