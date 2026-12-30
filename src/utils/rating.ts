export const getScoreLevel = (score: number) => {
  if (score < 6) return 'low';
  if (score < 7.5) return 'mid';
  if (score < 9) return 'good';
  return 'top';
};
