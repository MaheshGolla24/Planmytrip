'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePlannerContext } from '@/components/PlannerContext';
import { Calendar } from 'lucide-react';

type DatePickerProps = {
  nextHref?: string;
};

export default function DatePicker({ nextHref }: DatePickerProps) {
  const router = useRouter();
  const { departureDate, setDepartureDate, activeStep, setActiveStep } = usePlannerContext();
  const [isOpen, setIsOpen] = useState(false);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDepartureDate(e.target.value);
    setIsOpen(false);
    if (nextHref) {
      router.push(nextHref);
      return;
    }

    setActiveStep(activeStep + 1);
  };

  const today = new Date().toISOString().slice(0, 10);

  const handleQuickSelect = (offset: number) => {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    setDepartureDate(date.toISOString().slice(0, 10));
    if (nextHref) {
      router.push(nextHref);
      return;
    }

    setActiveStep(activeStep + 1);
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-slate-700">
        Departure Date
      </label>

      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between rounded-3xl border border-white/70 bg-white/80 p-4 text-left shadow-sm transition hover:border-emerald-200 focus:outline-none focus:border-emerald-400"
        >
          <span className="text-lg">
            {departureDate 
              ? new Date(departureDate).toLocaleDateString('en-IN', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })
              : 'Select departure date'}
          </span>
          <Calendar className="h-6 w-6 text-emerald-500" />
        </button>

        {isOpen && (
          <input
            type="date"
            min={today}
            value={departureDate}
            onChange={handleDateChange}
            className="absolute top-full mt-2 w-full rounded-3xl border border-white/70 bg-white/95 p-4 shadow-lg"
            autoFocus
          />
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[7, 14, 21, 30].map((offset) => (
          <button
            key={offset}
            type="button"
            onClick={() => handleQuickSelect(offset)}
            className="rounded-3xl border border-white/70 bg-white/75 px-4 py-3 text-sm font-medium text-slate-700 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
          >
            In {offset} days
          </button>
        ))}
      </div>
    </div>
  );
}