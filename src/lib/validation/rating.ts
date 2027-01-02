import { z } from 'zod';

const SCORE_MESSAGE = '総合点は5〜10の0.5刻みで入力してください';
const GRADE_MESSAGE = '攻撃と守備は1〜5で選んでください';
const gradeSchema = z.int(GRADE_MESSAGE).min(1, GRADE_MESSAGE).max(5, GRADE_MESSAGE);

// rating
export const ratingSchema = z.object({
  score: z.number(SCORE_MESSAGE).min(5, SCORE_MESSAGE).max(10, SCORE_MESSAGE).multipleOf(0.5, SCORE_MESSAGE),
  attack: gradeSchema,
  defense: gradeSchema,
  comment: z.string().max(500, '500文字以内で入力してください'),
});

export type RatingInput = z.infer<typeof ratingSchema>;
