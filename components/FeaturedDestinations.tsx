'use client';

import { useRef } from 'react';
import { useRouter } from 'next/navigation';
import DestinationCard from '@/components/DestinationCard';
import { FEATURED_DESTINATIONS } from '@/lib/constants';
import { usePlannerContext } from '@/components/PlannerContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function FeaturedDestinations() {
  const router = useRouter();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { destination, setDestination } = usePlannerContext();

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleSelectDestination = (selectedDestination: { name: string }) => {
    setDestination(selectedDestination.name);
    router.push('/travellers');
  };

  return (
    <section className="relative mx-auto mt-16 w-full overflow-hidden px-0 md:px-0">
      <div className="absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 md:flex">
        <button 
          onClick={() => scroll('left')}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-700 shadow-[0_10px_25px_rgba(0,0,0,0.12)] hover:bg-slate-100 transition-colors"
        >
          <ChevronLeft size={22} />
        </button>
      </div>

      <div className="absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 md:flex">
        <button 
          onClick={() => scroll('right')}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-700 shadow-[0_10px_25px_rgba(0,0,0,0.12)] hover:bg-slate-100 transition-colors"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div 
        ref={scrollContainerRef}
        className="no-scrollbar flex gap-3.5 overflow-x-auto px-4 pb-3 md:gap-4 md:px-24.5"
      >
        {FEATURED_DESTINATIONS.map((item) => (
          <DestinationCard
            key={item.id}
            destination={item}
            isSelected={item.name === destination}
            onSelect={handleSelectDestination}
          />
        ))}
      </div>
    </section>
  );
}
