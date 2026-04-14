'use client';

import { useRouter } from 'next/navigation';
import { usePlannerContext } from '@/components/PlannerContext';

const durationOptions = [
  { value: '3-5', label: '3 - 5 Days' },
  { value: '6-8', label: '6 - 8 Days' },
  { value: '9-12', label: '9 - 12 Days' },
  { value: '13-15', label: '13 - 15 Days' },
  { value: '16+', label: '16+ Days' },
];

type DurationSelectorProps = {
  nextHref?: string;
};

export default function DurationSelector({ nextHref }: DurationSelectorProps) {
  const router = useRouter();
  const { duration, setDuration, activeStep, setActiveStep } = usePlannerContext();

  const handleSelect = (value: string) => {
    setDuration(value);
    if (nextHref) {
      router.push(nextHref);
      return;
    }

    setActiveStep(activeStep + 1);
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-slate-700">
        How many days is your trip?
      </label>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {durationOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => handleSelect(option.label)}
            className={`rounded-3xl border p-5 text-center font-medium transition-all hover:-translate-y-1 hover:shadow-md ${
              duration === option.label
                ? 'border-emerald-400 bg-white text-slate-900 ring-2 ring-emerald-100'
                : 'border-white/70 bg-white/75 text-slate-700 hover:border-emerald-200'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}