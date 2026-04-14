import type { Destination, JourneyStep, Testimonial } from '@/lib/types';

export const NAV_ITEMS = [
  'Destination',
  'Travellers',
  'Duration',
  'Departure City',
  'Departure Date',
  'Cities',
  'User Details',
];

export const FEATURED_DESTINATIONS: Destination[] = [
  {
    id: 1,
    slug: 'vietnam',
    name: 'Vietnam',
    tagline: 'Land of Ascending Dragon',
    image:
      'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80',
    priceFrom: 1099,
    rating: 4.7,
    days: 6,
    country: 'Vietnam',
  },
  {
    id: 2,
    slug: 'bali',
    name: 'Bali',
    tagline: 'Cultural Paradise',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    priceFrom: 1249,
    rating: 4.8,
    days: 5,
    country: 'Indonesia',
  },
  {
    id: 3,
    slug: 'thailand',
    name: 'Thailand',
    tagline: 'The Kingdom of Smile',
    image:
      'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
    priceFrom: 999,
    rating: 4.6,
    days: 7,
    country: 'Thailand',
  },
  {
    id: 4,
    slug: 'japan',
    name: 'Japan',
    tagline: 'Land of Rising Sun',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    priceFrom: 1799,
    rating: 4.9,
    days: 8,
    country: 'Japan',
  },
  {
    id: 5,
    slug: 'maldives',
    name: 'Maldives',
    tagline: 'Create Memories In Blue',
    image:
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80',
    priceFrom: 2199,
    rating: 4.9,
    days: 5,
    country: 'Maldives',
  },
  {
    id: 6,
    slug: 'australia',
    name: 'Australia',
    tagline: 'Land of Down Under',
    image:
      'https://images.unsplash.com/photo-1524293581917-878a6d017c71?auto=format&fit=crop&w=1200&q=80',
    priceFrom: 1999,
    rating: 4.7,
    days: 9,
    country: 'Australia',
  },
  {
    id: 7,
    slug: 'singapore',
    name: 'Singapore',
    tagline: 'The Lion City',
    image:
      'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
    priceFrom: 1399,
    rating: 4.8,
    days: 4,
    country: 'Singapore',
  },
];

export const HOW_IT_WORKS: JourneyStep[] = [
  {
    id: 1,
    title: 'Tell us your style',
    description: 'Pick destination vibe, budget, travel dates, and group type.',
  },
  {
    id: 2,
    title: 'Get curated options',
    description: 'We generate handpicked routes with stays and local highlights.',
  },
  {
    id: 3,
    title: 'Adjust your itinerary',
    description: 'Swap activities, hotels, and pacing before booking.',
  },
  {
    id: 4,
    title: 'Travel with confidence',
    description: 'Receive confirmations, tips, and support during your trip.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Harshad More',
    location: 'Maldives',
    rating: 5,
    review:
      'Planned our Maldives vacation very well. The team was responsive and helpful from start to finish.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 2,
    name: 'Aarohi Gupta',
    location: 'Japan',
    rating: 5,
    review:
      'Our Japan route had perfect balance: cities, food and culture. Zero stress, fully smooth.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 3,
    name: 'Liam Ross',
    location: 'Bali',
    rating: 4,
    review:
      'Loved the personalized schedule and day-wise clarity. We saved time and got better stays.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
];
