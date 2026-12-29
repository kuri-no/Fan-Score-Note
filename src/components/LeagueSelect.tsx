'use client';

import { useRouter } from 'next/navigation';
import { useOptimistic, useTransition } from 'react';
import Loading from '@/components/Loading';

type LeagueSelectProps = {
  leagues: { slug: string; name: string }[];
  selectedSlug: string;
};

export default function LeagueSelect({ leagues, selectedSlug }: LeagueSelectProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [optimisticSlug, setOptimisticSlug] = useOptimistic(selectedSlug);

  const handleChange = (slug: string) => {
    startTransition(() => {
      setOptimisticSlug(slug);
      router.replace(`/teams/?league=${slug}`);
    });
  };

  return (
    <div className="flex items-center gap-3">
      <select
        aria-label="リーグ"
        value={optimisticSlug}
        onChange={event => handleChange(event.target.value)}
        className="w-50 h-12 pl-3 pr-10 border border-bg-deep rounded-sm bg-white bg-[url(/arrow-select.svg)] bg-position-[right_12px_center] bg-no-repeat appearance-none cursor-pointer text-base font-bold font-en text-primary-dark outline-none transition-colors duration-200 ease-base focus:border-primary"
      >
        {leagues.map(({ slug, name }) => (
          <option key={slug} value={slug}>
            {name}
          </option>
        ))}
      </select>
      {isPending && <Loading />}
    </div>
  );
}
