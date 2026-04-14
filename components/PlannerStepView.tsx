'use client';

import { useRouter } from 'next/navigation';
import { CalendarDays, MapPin, Users } from 'lucide-react';
import { usePlannerContext } from '@/components/PlannerContext';
import PageShell from '@/components/PageShell';
import DestinationSelector from '@/components/DestinationSelector';
import TravellerSelector from '@/components/TravellerSelector';
import DurationSelector from '@/components/DurationSelector';
import DepartureCity from '@/components/DepartureCity';
import DatePicker from '@/components/DatePicker';
import CitiesSelector from '@/components/CitiesSelector';
import UserDetailsForm from '@/components/UserDetailsForm';

type PlannerStepKey =
  | 'destination'
  | 'travellers'
  | 'duration'
  | 'departure-city'
  | 'departure-date'
  | 'cities'
  | 'user-details';

type PlannerStepViewProps = {
  step: PlannerStepKey;
};

const STEP_LABELS: Array<{ key: PlannerStepKey; label: string; href: string }> = [
  { key: 'destination', label: 'Destination', href: '/destination' },
  { key: 'travellers', label: 'Travellers', href: '/travellers' },
  { key: 'duration', label: 'Duration', href: '/duration' },
  { key: 'departure-city', label: 'Departure City', href: '/departure-city' },
  { key: 'departure-date', label: 'Departure Date', href: '/departure-date' },
  { key: 'cities', label: 'Cities', href: '/cities' },
  { key: 'user-details', label: 'User Details', href: '/user-details' },
];

const STEP_INDEX: Record<PlannerStepKey, number> = {
  destination: 0,
  travellers: 1,
  duration: 2,
  'departure-city': 3,
  'departure-date': 4,
  cities: 5,
  'user-details': 6,
};

function formatDateLabel(value: string) {
  if (!value) return 'Departure Date';

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) return value;

  return parsedDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function PlannerStepView({ step }: PlannerStepViewProps) {
  const router = useRouter();
  const {
    destination,
    travellers,
    duration,
    departureCity,
    departureDate,
    cities,
    userName,
    email,
    phone,
  } = usePlannerContext();

  const currentIndex = STEP_INDEX[step];
  const previousStep = STEP_LABELS[currentIndex - 1];
  const nextStep = STEP_LABELS[currentIndex + 1];

  const completed = [
    Boolean(destination),
    Boolean(travellers),
    Boolean(duration),
    Boolean(departureCity),
    Boolean(departureDate),
    cities.length > 0,
    Boolean(userName) && Boolean(email) && Boolean(phone),
  ];

  const isStepEnabled = (index: number) => {
    if (index === 0) return true;
    return completed.slice(0, index).every(Boolean);
  };

  const isCurrentStepEnabled = isStepEnabled(currentIndex);

  const canProceed =
    (step === 'destination' && Boolean(destination)) ||
    (step === 'travellers' && Boolean(travellers)) ||
    (step === 'duration' && Boolean(duration)) ||
    (step === 'departure-city' && Boolean(departureCity)) ||
    (step === 'departure-date' && Boolean(departureDate)) ||
    (step === 'cities' && cities.length > 0) ||
    (step === 'user-details' && Boolean(userName) && Boolean(email) && Boolean(phone));

  const title =
    step === 'destination'
      ? 'Where would you like to go?'
      : step === 'travellers'
        ? 'Who are you travelling with?'
        : step === 'duration'
          ? 'What\'s the duration of your holiday?'
          : step === 'departure-city'
            ? 'Where are you travelling from?'
            : step === 'departure-date'
              ? 'Pick your departure date'
              : step === 'cities'
                ? 'Choose cities'
                : 'Tell us about you';

  const handleNext = () => {
    if (!canProceed) return;

    if (step === 'user-details') {
      const params = new URLSearchParams({
        destination,
        travellers,
        duration,
        departureCity,
        departureDate,
        cities: cities.join(','),
        userName,
        email,
        phone,
      });

      router.push(`/search?${params.toString()}`);
      return;
    }

    if (nextStep) {
      router.push(nextStep.href);
    }
  };

  const summary = [
    { icon: MapPin, value: destination || 'Destination' },
    { icon: Users, value: travellers || 'Travellers' },
    { icon: CalendarDays, value: duration || 'Duration' },
    { icon: MapPin, value: departureCity || 'Departure city' },
    { icon: CalendarDays, value: formatDateLabel(departureDate) },
  ];

  return (
    <PageShell innerClassName="mx-auto w-full max-w-6xl px-4 py-8 md:px-8 md:py-10">
      <section className="glass rounded-[2rem] border border-white/40 p-5 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.55)] md:p-8 lg:p-10">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700/80">
          Plan your journey
        </p>
        <h3 className="mt-4 text-center text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">{title}</h3>

        <div className="mt-8">
          {isCurrentStepEnabled ? (
            <>
              {step === 'destination' ? <DestinationSelector nextHref={nextStep?.href} /> : null}
              {step === 'travellers' ? <TravellerSelector nextHref={nextStep?.href} /> : null}
              {step === 'duration' ? <DurationSelector nextHref={nextStep?.href} /> : null}
              {step === 'departure-city' ? <DepartureCity nextHref={nextStep?.href} /> : null}
              {step === 'departure-date' ? <DatePicker nextHref={nextStep?.href} /> : null}
              {step === 'cities' ? <CitiesSelector /> : null}
              {step === 'user-details' ? <UserDetailsForm /> : null}
            </>
          ) : (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 text-amber-800">
              Complete previous steps first to unlock this page.
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/50 pt-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            {summary.map((item, index) => {
              const Icon = item.icon;
              return (
                <span key={`${item.value}-${index}`} className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 shadow-sm ring-1 ring-emerald-200/70 backdrop-blur-sm">
                  <Icon size={14} /> {item.value}
                </span>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => previousStep && router.push(previousStep.href)}
              disabled={!previousStep}
              className="rounded-xl border border-white/70 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={!canProceed || !isCurrentStepEnabled}
              className="rounded-xl border border-emerald-500 bg-emerald-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-300"
            >
              {step === 'user-details' ? 'Build My Trip' : 'Next'}
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}