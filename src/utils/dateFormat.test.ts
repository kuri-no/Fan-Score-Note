import { describe, expect, test } from 'vitest';
import { formatDate } from './dateFormat';

// 本番と同じ UTC で確認
process.env.TZ = 'UTC';

describe('formatDate', () => {
  test('UTC の日時を日本時間に変換する', () => {
    expect(formatDate(new Date('2026-12-26T20:00:00Z'))).toBe('2026.12.27 05:00');
  });
});
