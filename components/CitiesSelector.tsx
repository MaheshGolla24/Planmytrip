'use client';

import { usePlannerContext } from '@/components/PlannerContext';

type CitiesSelectorProps = {
  nextHref?: string;
};

export default function CitiesSelector({ nextHref }: CitiesSelectorProps) {
  const { cities, setCities, destination } = usePlannerContext();

  // Simple multi-select simulation (you can enhance with chips later)
  const handleCityToggle = (city: string) => {
    if (cities.includes(city)) {
      setCities(cities.filter(c => c !== city));
    } else {
      setCities([...cities, city]);
    }
  };

  const popularDestinations = ['Bali', 'Thailand', 'Japan', 'Maldives', 'Vietnam', 'Dubai', 'Singapore'];

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-slate-700">
        Preferred Cities / Places in {destination || 'your destination'}
      </label>

      <div className="flex flex-wrap gap-3">
        {popularDestinations.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => handleCityToggle(city)}
            className={`rounded-3xl border px-6 py-3 text-sm font-medium transition-all hover:-translate-y-1 hover:shadow-md ${
              cities.includes(city)
                ? 'border-emerald-400 bg-white text-slate-900 ring-2 ring-emerald-100'
                : 'border-white/70 bg-white/75 text-slate-700 hover:border-emerald-200'
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      {cities.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-sm text-slate-500">Selected:</p>
          <div className="flex flex-wrap gap-2">
            {cities.map((city) => (
              <span
                key={city}
                className="flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-1.5 text-sm text-emerald-800 shadow-sm"
              >
                {city}
                <button type="button" onClick={() => setCities(cities.filter(c => c !== city))} className="text-emerald-700 hover:text-red-500">×</button>
              </span>
            ))}
          </div>
        </div>
      )}

      {nextHref ? (
        <div className="pt-2">
          <a
            href={nextHref}
            className="inline-flex rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            Continue
          </a>
        </div>
      ) : null}
    </div>
  );
}