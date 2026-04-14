import { Suspense } from 'react';
import PageShell from '@/components/PageShell';
import DestinationsBrowser from '@/components/DestinationsBrowser';


export default function DestinationsPage() {
	return (
		<PageShell innerClassName="mx-auto w-full max-w-7xl px-4 py-8 md:px-8 md:py-10">
			<section className="glass rounded-[2rem] border border-white/40 p-5 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.45)] md:p-8">
				<p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700/80">Collection</p>
				<h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">All Destinations</h1>
				<p className="mt-2 max-w-2xl text-sm text-slate-600 md:text-base">Explore every available destination card in the same warm, layered style used on the home page.</p>
				<Suspense fallback={<p className="mt-6 text-sm text-slate-500">Loading destinations...</p>}>
					<DestinationsBrowser />
				</Suspense>
			</section>
		</PageShell>
	);
}
