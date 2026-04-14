import { FEATURED_DESTINATIONS } from '@/lib/constants';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get('destination') ?? '').trim().toLowerCase();
  const travelers = Number(searchParams.get('travelers') ?? 1);

  const filtered = FEATURED_DESTINATIONS.filter((item) => {
    if (!query) return true;
    return (
      item.name.toLowerCase().includes(query) ||
      item.country.toLowerCase().includes(query) ||
      item.tagline.toLowerCase().includes(query)
    );
  }).map((item) => ({
    ...item,
    estimatedGroupBudget: Math.round(item.priceFrom * Math.max(travelers, 1)),
  }));

  return Response.json({
    data: filtered,
    meta: {
      destination: query,
      travelers: Number.isNaN(travelers) ? 1 : travelers,
      total: filtered.length,
    },
  });
}
