'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CircleX, Menu } from 'lucide-react';
import { NAV_ITEMS } from '@/lib/constants';
import { Plane } from 'lucide-react';
import { usePlannerContext } from '@/components/PlannerContext';

function formatDateLabel(value: string) {
  if (!value) return 'Departure Date';

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) return value;

  return parsedDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function Navbar() {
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
	const pathname = usePathname();

	const stepRoutes = [
		'/destination',
		'/travellers',
		'/duration',
		'/departure-city',
		'/departure-date',
		'/cities',
		'/user-details',
	];

	const departureShort = departureCity ? departureCity.split(',')[0] : 'Departure City';
	const citiesLabel = cities.length === 0 ? 'Cities' : cities.length === 1 ? cities[0] : `${cities.length} Cities`;
	const userDetailsLabel = userName ? userName : 'User Details';

	const labels = [
		destination || 'Destination',
		travellers || 'Travellers',
		duration || 'Duration',
		departureShort,
		formatDateLabel(departureDate),
		citiesLabel,
		userDetailsLabel,
	];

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

	return (
		<header className="sticky top-0 z-50 border-b border-white/45 bg-white/72 text-slate-900 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.45)] backdrop-blur-xl">
			<nav className="mx-auto flex h-20 w-full items-center justify-between px-3 md:px-4">
				<Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-slate-900">
					<span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm">
						<Plane size={15} />
					</span>
					<span className="text-[18px] leading-none">Plan My Tour</span>
				</Link>

				<div className="hidden items-center gap-3 text-[14px] text-slate-500 lg:flex">
					{NAV_ITEMS.map((_, index) => {
						const href = stepRoutes[index];
						const isActive = pathname === href;
						const isEnabled = isStepEnabled(index);

						return (
							<div key={NAV_ITEMS[index]} className="flex items-center gap-3">
								{isEnabled ? (
									<Link
										href={href}
										className={isActive ? 'font-semibold text-slate-900 underline decoration-emerald-500 decoration-2 underline-offset-8' : 'transition hover:text-slate-900'}
									>
										{labels[index]}
									</Link>
								) : (
									<span className="cursor-not-allowed text-slate-300">{labels[index]}</span>
								)}
								{index < NAV_ITEMS.length - 1 ? <span className="text-slate-300">•</span> : null}
							</div>
						);
					})}
				</div>

				<button
					aria-label="Close"
					className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition hover:bg-slate-100"
					type="button"
				>
					<CircleX size={28} strokeWidth={1.4} className="text-slate-400" />
				</button>
				<button aria-label="Menu" className="ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/0 text-slate-700 lg:hidden" type="button">
					<Menu size={18} />
				</button>
			</nav>
		</header>
	);
}
