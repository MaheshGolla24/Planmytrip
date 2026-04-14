import FeaturedDestinations from '@/components/FeaturedDestinations';
import Hero from '@/components/Hero';
import Testimonials from '@/components/Testimonials';
import PageShell from '@/components/PageShell';

export default function HomePage() {
	return (
		<PageShell>
			<div>
				<Hero />
				<FeaturedDestinations />
				<Testimonials />
			</div>
		</PageShell>
	);
}
