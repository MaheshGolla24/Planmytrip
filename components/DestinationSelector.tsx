'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { FEATURED_DESTINATIONS } from '@/lib/constants';
import { usePlannerContext } from '@/components/PlannerContext';

type DestinationSelectorProps = {
  nextHref?: string;
};

export default function DestinationSelector({ nextHref }: DestinationSelectorProps) {
  const router = useRouter();
  const { destination, setDestination } = usePlannerContext();
  const destinationCards = useMemo(() => FEATURED_DESTINATIONS.slice(0, 6), []);

  const handleSelect = (value: string) => {
    setDestination(value);
    if (nextHref) {
      router.push(nextHref);
    }
  };

  return (
    <div className="space-y-6">
      <label className="flex h-13 items-center gap-3 rounded-2xl border border-emerald-200 bg-white/80 px-4 shadow-sm backdrop-blur-sm">
        <span className="text-slate-300">⌕</span>
        <input
          className="w-full bg-transparent text-[20px] font-semibold text-slate-800 outline-none placeholder:text-slate-400"
          placeholder="Search destinations"
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && destination.trim() && nextHref) {
              event.preventDefault();
              router.push(nextHref);
            }
          }}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {destinationCards.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelect(item.name)}
            className={`overflow-hidden rounded-3xl border bg-white/80 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
              destination === item.name ? 'border-emerald-400 ring-2 ring-emerald-100' : 'border-white/70'
            }`}
          >
            <img src={item.image} alt={item.name} className="h-36 w-full object-cover" />
            <div className="p-4">
              <p className="text-xl font-bold text-slate-900">{item.name}</p>
              <p className="mt-1 text-sm text-slate-600">{item.tagline}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}