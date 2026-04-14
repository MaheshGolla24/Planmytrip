'use client';

import { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import DestinationCard from '@/components/DestinationCard';
import { usePlannerContext } from '@/components/PlannerContext';
import { FEATURED_DESTINATIONS } from '@/lib/constants';
import { Search } from 'lucide-react';

export default function DestinationsBrowser() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const { destination, setDestination } = usePlannerContext();
	const [query, setQuery] = useState(searchParams.get('q') ?? searchParams.get('destination') ?? '');

	const normalizedQuery = query.trim().toLowerCase();

	const filteredDestinations = useMemo(() => FEATURED_DESTINATIONS.filter((item) => {
		if (!normalizedQuery) return true;

		return (
			item.name.toLowerCase().includes(normalizedQuery) ||
			item.country.toLowerCase().includes(normalizedQuery) ||
			item.tagline.toLowerCase().includes(normalizedQuery) ||
			item.slug.toLowerCase().includes(normalizedQuery)
		);
	}), [normalizedQuery]);

	const onSearch = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const params = new URLSearchParams();
		if (query.trim()) {
			params.set('q', query.trim());
		}

		const target = params.toString() ? `/destinations?${params.toString()}` : '/destinations';
		router.replace(target);
	};

	const handleDestinationSelect = (selectedDestination: { name: string }) => {
		setDestination(selectedDestination.name);
		router.push('/travellers');
	};

	return (
		<>
			<form onSubmit={onSearch} className="mt-6">
				<label className="flex h-12 items-center gap-3 rounded-2xl border border-emerald-200 bg-white/80 px-4 shadow-sm backdrop-blur-sm">
					<Search size={18} className="text-slate-300" />
					<input
						type="search"
						name="destination"
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder="Search destination, country, or vibe"
						className="w-full bg-transparent text-[16px] font-medium text-slate-800 outline-none placeholder:text-slate-400"
						autoComplete="off"
					/>
				</label>
			</form>

			<p className="mt-3 text-sm text-slate-600">
				Showing {filteredDestinations.length} of {FEATURED_DESTINATIONS.length} destinations
			</p>

			<section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
				{filteredDestinations.map((item) => (
					<DestinationCard
						key={item.id}
						destination={item}
						isSelected={item.name === destination}
						onSelect={handleDestinationSelect}
					/>
				))}
			</section>

			<p className="mt-4 text-sm font-medium text-emerald-700">
				Selected destination: {destination || 'None selected'}
			</p>

			{filteredDestinations.length === 0 ? (
				<p className="mt-8 rounded-xl border border-amber-200 bg-amber-50/90 p-4 text-amber-800">
					No destinations found. Try another search keyword.
				</p>
			) : null}
		</>
	);
}