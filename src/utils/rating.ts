export const getScoreColor = (score: number) => {
  if (score < 6) return 'bg-score-low';
  if (score < 7.5) return 'bg-score-mid';
  if (score < 9) return 'bg-score-good';
  return 'bg-score-top';
};
