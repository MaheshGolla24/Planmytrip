'use client';

import { useRouter } from 'next/navigation';
import { usePlannerContext } from '@/components/PlannerContext';

const travellerOptions = [
  { id: 'couple', label: 'Couple', emoji: '❤️' },
  { id: 'family', label: 'Family', emoji: '👨‍👩‍👧‍👦' },
  { id: 'friends', label: 'Friends', emoji: '👥' },
  { id: 'solo', label: 'Solo', emoji: '🧳' },
  { id: 'senior', label: 'Senior Citizen', emoji: '🧓' },
];

type TravellerSelectorProps = {
  nextHref?: string;
};

export default function TravellerSelector({ nextHref }: TravellerSelectorProps) {
  const router = useRouter();
  const { travellers, setTravellers, activeStep, setActiveStep } = usePlannerContext();

  const handleSelect = (value: string) => {
    setTravellers(value);
    if (nextHref) {
      router.push(nextHref);
      return;
    }

    setActiveStep(activeStep + 1);
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-slate-700">
        Who are you travelling with?
      </label>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {travellerOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => handleSelect(option.label)}
            className={`flex flex-col items-center justify-center rounded-3xl border p-6 transition-all hover:-translate-y-1 hover:shadow-lg ${
              travellers === option.label
                ? 'border-emerald-400 bg-white ring-2 ring-emerald-100 scale-[1.02]'
                : 'border-white/70 bg-white/75 hover:border-emerald-200'
            }`}
          >
            <span className="text-4xl mb-3">{option.emoji}</span>
            <span className="font-semibold text-lg text-slate-800">
              {option.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}