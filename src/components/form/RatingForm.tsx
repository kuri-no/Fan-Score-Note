'use client';

import type { CSSProperties } from 'react';
import PageButton from '@/components/button/PageButton';

// TODO: 書きかけのロジック。React 化するときにコメントを外す
// const { register, handleSubmit, control, setValue } = useForm<RatingInput>({
//   resolver: zodResolver(ratingSchema),
//   defaultValues: defaultValues ?? { score: 7.5, comment: '' },
// });
// const score = useWatch({ control, name: 'score' });
//
// const onSubmit = async (data: RatingInput) => {
//   const result = await login(data);
//
//   if (result?.error) {
//     setError('root', { message: result.error });
//   }
// };

export default function RatingForm() {
  return (
    <form noValidate className="mt-4">
      <div className="grid justify-items-center p-4 border border-bg-deep rounded-base bg-white shadow-sm">
        <div className="grid justify-items-center w-full max-w-80">
          <label htmlFor="score" className="flex items-center text-xl font-bold">
            総合点<span className="text-xs text-muted">（0.5点刻み）</span>
          </label>
          <div className="grid grid-cols-[auto_auto_auto] items-center gap-4 w-fit mt-2">
            <button
              type="button"
              aria-label="0.5点下げる"
              className="grid place-items-center size-10 border border-bg-deep rounded-sm bg-white font-bold font-en text-primary"
            >
              −
            </button>
            <p className="grid place-items-center w-25 h-18 rounded-full bg-score-good text-5xl font-bold font-en text-white">7.5</p>
            <button
              type="button"
              aria-label="0.5点上げる"
              className="grid place-items-center size-10 border border-bg-deep rounded-sm bg-white font-bold font-en text-primary"
            >
              +
            </button>
          </div>
          {/* TODO: React 化したら onInput を消し、--progress（塗る長さ）を score から計算する */}
          <input
            id="score"
            type="range"
            min={5}
            max={10}
            step={0.5}
            defaultValue={7.5}
            style={{ '--progress': '50%' } as CSSProperties}
            onInput={e => e.currentTarget.style.setProperty('--progress', `${((e.currentTarget.valueAsNumber - 5) / 5) * 100}%`)}
            className="block w-full h-1 my-7 rounded-full bg-[linear-gradient(to_right,var(--color-primary)_var(--progress),var(--color-primary-pale)_var(--progress))] appearance-none cursor-pointer [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:bg-primary"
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
            <label className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10">
              <input type="radio" name="attack" value="1" className="sr-only" />1
            </label>
            <label className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10">
              <input type="radio" name="attack" value="2" className="sr-only" />2
            </label>
            <label className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10">
              <input type="radio" name="attack" value="3" className="sr-only" defaultChecked />3
            </label>
            <label className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10">
              <input type="radio" name="attack" value="4" className="sr-only" />4
            </label>
            <label className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10">
              <input type="radio" name="attack" value="5" className="sr-only" />5
            </label>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 mt-2 pt-2 border-t border-bg-deep">
          <p id="defense-label" className="text-sm font-bold">
            守備
          </p>
          <div role="radiogroup" aria-labelledby="defense-label" className="grid grid-cols-5 gap-1 p-1 rounded-sm bg-bg-dark">
            <label className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10">
              <input type="radio" name="defense" value="1" className="sr-only" />1
            </label>
            <label className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10">
              <input type="radio" name="defense" value="2" className="sr-only" />2
            </label>
            <label className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10">
              <input type="radio" name="defense" value="3" className="sr-only" defaultChecked />3
            </label>
            <label className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10">
              <input type="radio" name="defense" value="4" className="sr-only" />4
            </label>
            <label className="relative grid place-items-center size-12 rounded-sm font-bold font-en text-primary-dark cursor-pointer transition-colors duration-200 ease-base has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-primary max-md:size-10">
              <input type="radio" name="defense" value="5" className="sr-only" />5
            </label>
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
          placeholder="印象に残ったプレー、次の試合で期待することなど"
          className="p-3 border border-bg-deep rounded-sm bg-white outline-none resize-none placeholder:text-muted focus:border-primary"
        />
        <p className="text-right text-xs font-en text-muted">0 / 500</p>
      </div>

      <PageButton type="submit" variant="full" text="保存する" className="mt-6 max-md:mt-4" />
    </form>
  );
}
