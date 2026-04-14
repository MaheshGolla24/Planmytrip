'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, ArrowRight, Check } from 'lucide-react';
import type { Destination } from '@/lib/types';

type DestinationCardProps = {
  destination: Destination;
  isSelected?: boolean;
  onSelect?: (destination: Destination) => void;
};

export default function DestinationCard({ destination, isSelected = false, onSelect }: DestinationCardProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const selectable = typeof onSelect === 'function';

  const handleSelect = () => {
    onSelect?.(destination);
  };

  return (
    <article
      className={`group relative h-80 min-w-56 perspective md:h-125 md:min-w-80 ${
        selectable ? 'cursor-pointer' : ''
      }`}
      onMouseEnter={() => setHoveredId(destination.id)}
      onMouseLeave={() => setHoveredId(null)}
      onClick={selectable ? handleSelect : undefined}
      role={selectable ? 'button' : undefined}
      tabIndex={selectable ? 0 : undefined}
      onKeyDown={(event) => {
        if (!selectable) return;

        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handleSelect();
        }
      }}
    >
      <motion.div
        className={`relative h-full w-full preserve-3d transition-transform duration-700 ${
          isSelected ? 'ring-3 ring-emerald-400 ring-offset-2 ring-offset-white rounded-3xl' : ''
        }`}
        style={{
          transformStyle: 'preserve-3d',
          transform: hoveredId === destination.id ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* FRONT SIDE */}
        <div className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden shadow-2xl backface-hidden bg-black">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Top Badges */}
          <div className="absolute top-5 left-5 right-5 flex gap-3 justify-center">
            <div className="bg-white/90 text-gray-700 text-xs font-medium px-5 py-1.5 rounded-full shadow">
              In Season
            </div>
            {'isPopular' in destination && destination.isPopular ? (
              <div className="bg-white text-red-600 text-xs font-bold px-5 py-1.5 rounded-full flex items-center gap-1 shadow">
                <Clock className="w-3.5 h-3.5" /> IN SEASON
              </div>
            ) : null}
          </div>

          {/* Destination Name at Bottom */}
          <div className="absolute bottom-8 left-0 right-0 text-center">
            <h3 className="text-white text-5xl font-bold tracking-tighter drop-shadow-lg">
              {destination.name}
            </h3>
          </div>
        </div>

        {/* BACK SIDE - HORIZONTAL SPLIT */}
        <div 
          className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden shadow-2xl bg-white backface-hidden flex flex-col"
          style={{ transform: 'rotateY(180deg)' }}
        >
          {/* TOP HALF - IMAGE */}
          <div className="relative h-1/2 overflow-hidden">
            <img
              src={destination.image}
              alt={destination.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/30 to-transparent" />
            
            {/* Optional subtle name on image */}
            <div className="absolute bottom-4 left-6 text-white">
              <h4 className="text-2xl font-bold tracking-tight drop-shadow">{destination.name}</h4>
            </div>
          </div>

          {/* BOTTOM HALF - CONTENT */}
          <div className="h-1/2 p-7 flex flex-col bg-white">
            
            <div className=" flex-1">
            

              {/* Star Rating */}
              <div className="flex gap-1 text-2xl text-yellow-400">
                {Array.from({ length: destination.rating || 0 }).map((_, i) => (
                  <Star key={i} className="fill-current" />
                ))}
              </div>

              {/* Name */}
              <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                {destination.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                {destination.tagline}
              </p>
            </div>

            {/* Price Section */}
            <div className="mt-auto pt-2 border-t border-gray-200">
              <div className="text-sm text-gray-500">Starting from</div>
              <div className="text-2xl font-semibold text-emerald-500 ">
                {destination.priceFrom.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
              </div>

              {selectable ? (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleSelect();
                  }}
                  className={`mt-2 w-full rounded-2xl py-4 font-semibold flex items-center justify-center gap-3 transition-all ${
                    isSelected
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  {isSelected ? 'Destination Selected' : 'Select Destination'}
                  {isSelected ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  )}
                </button>
              ) : (
                <button type="button" className="mt-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 transition-all group">
                  Discover This Destination
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </article>
  );
}
