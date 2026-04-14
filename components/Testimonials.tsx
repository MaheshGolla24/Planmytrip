import Image from 'next/image';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/constants';

export default function Testimonials() {
  const testimonial = TESTIMONIALS[0];

  return (
    <section className="mx-auto mt-24 w-full max-w-6xl px-4 pb-6 md:mt-28 md:px-8" id="reviews">
      <div className="mx-auto flex max-w-205 items-center justify-center gap-8 py-4 md:gap-10">
        <div className="flex items-start gap-3">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            width={36}
            height={36}
            className="mt-1 h-8 w-8 rounded-full object-cover md:h-10 md:w-10"
          />
          <div className="max-w-115 text-left text-[12px] leading-[1.45] text-white-700 md:text-[13px]">
            <p>{testimonial.review}</p>
            <p className="mt-1 font-semibold text-emerald-700">
              {testimonial.name}, {testimonial.location}
            </p>
          </div>
        </div>

        <div className="h-10 w-px bg-[#c9b8ee]" />

        <div className="flex items-center gap-2 text-left">
          <div className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 bg-white text-[12px] font-semibold text-[#4285f4] shadow-sm">
            G
          </div>
          <div>
            <div className="flex items-center gap-1 text-[13px] text-white-700">
              <span className="font-semibold">4.6 / 5</span>
              <Star size={13} fill="currentColor" className="text-amber-400" />
            </div>
            <p className="text-[12px] text-white-500">8250 reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}
