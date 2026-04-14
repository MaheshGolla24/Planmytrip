'use client';

import { useRouter } from 'next/navigation';
import { usePlannerContext } from '@/components/PlannerContext';

const popularCities = [
  'Hyderabad', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai',
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Goa'
];

type DepartureCityProps = {
  nextHref?: string;
};

export default function DepartureCity({ nextHref }: DepartureCityProps) {
  const router = useRouter();
  const { departureCity, setDepartureCity, activeStep, setActiveStep } = usePlannerContext();

  const handleSelect = (city: string) => {
    setDepartureCity(city);
    if (nextHref) {
      router.push(nextHref);
      return;
    }

    setActiveStep(activeStep + 1);
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-slate-700">
        Departure City
      </label>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {popularCities.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => handleSelect(city)}
            className={`rounded-3xl border px-4 py-3 text-sm font-medium transition-all hover:-translate-y-1 hover:shadow-md ${
              departureCity === city
                ? 'border-emerald-400 bg-white text-slate-900 ring-2 ring-emerald-100'
                : 'border-white/70 bg-white/75 text-slate-700 hover:border-emerald-200'
            }`}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}