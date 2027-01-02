'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/dal/auth';
import { getAppearance, upsertRating } from '@/lib/dal/rating';
import { type RatingInput, ratingSchema } from '@/lib/validation/rating';

// save
export async function saveRating(teamId: number, matchId: number, playerId: number, input: RatingInput): Promise<{ error: string } | undefined> {
  await requireUser();

  const parsed = ratingSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? '入力内容を確認してください' };
  }

  try {
    const appearance = await getAppearance(teamId, matchId, playerId);
    if (!appearance) return { error: 'この試合に出場していない選手は採点できません' };

    await upsertRating(matchId, playerId, parsed.data);
  } catch (error) {
    console.error('採点の保存に失敗しました', error);
    return { error: '採点の保存に失敗しました。時間をおいて再度お試しください' };
  }

  const matchPath = `/teams/${teamId}/matches/${matchId}`;
  revalidatePath(matchPath);
  revalidatePath(`${matchPath}/players/${playerId}`);
  revalidatePath('/mypage');
  revalidatePath(`/mypage/players/${playerId}`);

  redirect(`${matchPath}/`);
}
