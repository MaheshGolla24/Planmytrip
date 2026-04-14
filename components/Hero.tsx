'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export default function Hero() {
  const router = useRouter();
  const [destination, setDestination] = useState('');

  const openDestinations = () => {
    router.push('/destinations');
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!destination.trim()) return;

    const params = new URLSearchParams({
      q: destination.trim(),
    });

    router.push(`/destinations?${params.toString()}`);
  };

  return (
    <section className="mx-auto w-full max-w-4xl px-4 pt-16 text-center md:px-8 md:pt-20">
      <p className="text-[24px] font-semibold leading-tight text-slate-900 md:text-[34px]">
        What&apos;s <span className="accent-script text-emerald-500">your pick</span> for your next vacation
      </p>

      <form onSubmit={onSubmit} className="mx-auto mt-8 w-full max-w-155">
        <label className="flex h-12 items-center gap-3 rounded-2xl border border-[#8cf24f] bg-white px-4 shadow-[0_0_0_1px_rgba(140,242,79,0.18),0_8px_25px_rgba(0,0,0,0.04)]" onClick={openDestinations}>
          <Search size={18} className="text-slate-300" />
          <input
            className="w-full bg-transparent text-[17px] font-medium text-slate-800 outline-none placeholder:text-[#9aa0c9]"
            placeholder="Pick your destination"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            onFocus={openDestinations}
            autoComplete="off"
          />
        </label>
      </form>
    </section>
  );
}
