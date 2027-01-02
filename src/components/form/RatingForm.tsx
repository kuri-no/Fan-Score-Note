'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { saveRating } from '@/actions/ratings';
import PageButton from '@/components/button/PageButton';
import { type RatingInput, ratingSchema } from '@/lib/validation/rating';
import { getScoreColor } from '@/utils/rating';

const GRADES = [1, 2, 3, 4, 5];

type RatingFormProps = {
  teamId: number;
  matchId: number;
  playerId: number;
  defaultValues: RatingInput | null;
};

export default function RatingForm({ teamId, matchId, playerId, defaultValues }: RatingFormProps) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RatingInput>({
    resolver: zodResolver(ratingSchema),
    defaultValues: defaultValues ?? { score: 7.5, attack: 3, defense: 3, comment: '' },
  });
  const score = useWatch({ control, name: 'score' });
  const attack = useWatch({ control, name: 'attack' });
  const defense = useWatch({ control, name: 'defense' });
  const comment = useWatch({ control, name: 'comment' });
  const progress = ((score - 5) / 5) * 100;

  const onSubmit = async (data: RatingInput) => {
    const result = await saveRating(teamId, matchId, playerId, data);

    if (result?.error) {
      setError('root', { message: result.error });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4">
      <div className="grid justify-items-center p-4 border border-bg-deep rounded-base bg-white shadow-sm">
        <div className="grid justify-items-center w-full max-w-80">
          <label htmlFor="score" className="flex items-center text-xl font-bold">
            総合点<span className="text-xs text-muted">（0.5点刻み）</span>
          </label>
          <div className="grid grid-cols-[auto_auto_auto] items-center gap-4 w-fit mt-2">
            <button
              type="button"
              aria-label="0.5点下げる"
              disabled={score <= 5}
              onClick={() => setValue('score', score - 0.5)}
              className="grid place-items-center size-10 border border-bg-deep rounded-sm bg-white font-bold font-en text-primary disabled:opacity-40"
            >
              −
            </button>
            <p className={`grid place-items-center w-32 h-18 rounded-full ${getScoreColor(score)} text-5xl font-bold font-en text-white`}>
              {score.toFixed(1)}
            </p>
            <button
              type="button"
              aria-label="0.5点上げる"
              disabled={score >= 10}
              onClick={() => setValue('score', score + 0.5)}
              className="grid place-items-center size-10 border border-bg-deep rounded-sm bg-white font-bold font-en text-primary disabled:opacity-40"
            >
              +
            </button>
          </div>
          <input
            id="score"
            type="range"
            min={5}
            max={10}
            step={0.5}
            style={{ background: `linear-gradient(to right, var(--color-primary) ${progress}%, var(--color-primary-pale) ${progress}%)` }}
            className="block w-full h-1 my-7 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:bg-primary"
            {...register('score', { valueAsNumber: true })}
          />
          <div className="flex justify-between w-full">
            <p className="text-xs font-bold font-en text-muted">5.0</p>
            <p className="text-xs font-bold font-en text-muted">10.0</p>
          </div>
        </div>
      </div>

      <div className="mt-6 p-3 border border-bg-deep rounded-base bg-white max-md:mt-4 max-md:p-2">
        <div className="flex items-center justify-between gap-3">
          <p id="attack-label" className="text-sm font-bold">
            攻撃
          </p>
          <div role="radiogroup" aria-labelledby="attack-label" className="grid grid-cols-5 gap-1 p-1 rounded-sm bg-bg-dark">
            {GRADES.map(grade => (
              <label
                key={grade}
                className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10"
              >
                <input type="radio" name="attack" checked={attack === grade} onChange={() => setValue('attack', grade)} className="sr-only" />
                {grade}
              </label>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 mt-2 pt-2 border-t border-bg-deep">
          <p id="defense-label" className="text-sm font-bold">
            守備
          </p>
          <div role="radiogroup" aria-labelledby="defense-label" className="grid grid-cols-5 gap-1 p-1 rounded-sm bg-bg-dark">
            {GRADES.map(grade => (
              <label
                key={grade}
                className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10"
              >
                <input type="radio" name="defense" checked={defense === grade} onChange={() => setValue('defense', grade)} className="sr-only" />
                {grade}
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-2 mt-6 max-md:mt-4">
        <label htmlFor="comment" className="text-sm font-bold text-primary-dark">
          感想
        </label>
        <textarea
          id="comment"
          rows={3}
          aria-invalid={errors.comment ? true : undefined}
          placeholder="印象に残ったプレー、次の試合で期待することなど"
          className="p-3 border border-bg-deep rounded-sm bg-white outline-none resize-none placeholder:text-muted focus:border-primary aria-invalid:border-danger"
          {...register('comment')}
        />
        <p className="text-right text-xs font-en text-muted">{comment.length} / 500</p>
        {errors.comment?.message && (
          <p role="alert" className="text-xs text-danger">
            {errors.comment.message}
          </p>
        )}
      </div>

      {errors.root?.message && (
        <p role="alert" className="mt-6 p-3 border border-danger rounded-sm bg-white text-sm text-danger max-md:mt-4">
          {errors.root.message}
        </p>
      )}

      <PageButton type="submit" variant="full" text="保存する" loading={isSubmitting} className="mt-6 max-md:mt-4" />
    </form>
  );
}
