import { Compass, Map, PlaneTakeoff, Sparkles } from 'lucide-react';
import { HOW_IT_WORKS } from '@/lib/constants';

const ICONS = [Compass, Sparkles, Map, PlaneTakeoff];

export default function HowItWorks() {
  return (
    <section className="mx-auto mt-20 w-full max-w-7xl px-4 md:px-8" id="how-it-works">
      <h2 className="text-center text-3xl font-bold text-slate-900 md:text-4xl">How planning works</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {HOW_IT_WORKS.map((step, index) => {
          const Icon = ICONS[index] ?? Compass;
          return (
            <article
              key={step.id}
              className="rounded-2xl border border-emerald-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700">
                <Icon size={18} />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
