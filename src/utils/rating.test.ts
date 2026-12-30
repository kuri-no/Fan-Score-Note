import { describe, expect, test } from 'vitest';
import { getScoreLevel } from './rating';

describe('getScoreLevel', () => {
  test('採点したスコアを4段階に振り分ける', () => {
    expect(getScoreLevel(5)).toBe('low');
    expect(getScoreLevel(5.5)).toBe('low');
    expect(getScoreLevel(6)).toBe('mid');
    expect(getScoreLevel(6.5)).toBe('mid');
    expect(getScoreLevel(7)).toBe('mid');
    expect(getScoreLevel(7.5)).toBe('good');
    expect(getScoreLevel(8)).toBe('good');
    expect(getScoreLevel(8.5)).toBe('good');
    expect(getScoreLevel(9)).toBe('top');
    expect(getScoreLevel(9.5)).toBe('top');
    expect(getScoreLevel(10)).toBe('top');
  });
});
