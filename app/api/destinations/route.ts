import { FEATURED_DESTINATIONS } from '@/lib/constants';

export async function GET() {
  return Response.json({
    data: FEATURED_DESTINATIONS,
    total: FEATURED_DESTINATIONS.length,
  });
}
