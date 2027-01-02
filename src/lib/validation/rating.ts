import { z } from 'zod';

const gradeSchema = z.int('1〜5で選んでください').min(1).max(5);

// rating
export const ratingSchema = z.object({
  score: z.number().min(5).max(10).multipleOf(0.5),
  attack: gradeSchema,
  defense: gradeSchema,
  comment: z.string().max(500, '500文字以内で入力してください'),
});

export type RatingInput = z.infer<typeof ratingSchema>;
