import { describe, expect, test } from 'vitest';
import { getScoreColor } from './rating';

describe('getScoreColor', () => {
  test('採点したスコアを4段階の色に振り分ける', () => {
    expect(getScoreColor(5)).toBe('bg-score-low');
    expect(getScoreColor(5.5)).toBe('bg-score-low');
    expect(getScoreColor(6)).toBe('bg-score-mid');
    expect(getScoreColor(6.5)).toBe('bg-score-mid');
    expect(getScoreColor(7)).toBe('bg-score-mid');
    expect(getScoreColor(7.5)).toBe('bg-score-good');
    expect(getScoreColor(8)).toBe('bg-score-good');
    expect(getScoreColor(8.5)).toBe('bg-score-good');
    expect(getScoreColor(9)).toBe('bg-score-top');
    expect(getScoreColor(9.5)).toBe('bg-score-top');
    expect(getScoreColor(10)).toBe('bg-score-top');
  });
});
