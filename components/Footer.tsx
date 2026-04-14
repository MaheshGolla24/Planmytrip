import Link from 'next/link';

export default function Footer() {
	return (
		<footer className="border-t border-white/40 bg-white/70 backdrop-blur-xl">
			<div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-10 text-sm text-slate-600 md:flex-row md:items-center md:justify-between md:px-8">
				<div>
					<p className="text-lg font-semibold text-slate-900">PlanMyTour</p>
					<p className="mt-1">Build your dream trip with curated itineraries.</p>
				</div>

				<div className="flex flex-wrap items-center gap-4">
					<Link href="#" className="transition hover:text-slate-900">
						About
					</Link>
					<Link href="#" className="transition hover:text-slate-900">
						Support
					</Link>
					<Link href="#" className="transition hover:text-slate-900">
						Privacy
					</Link>
					<Link href="#" className="transition hover:text-slate-900">
						Terms
					</Link>
				</div>
			</div>
		</footer>
	);
}
