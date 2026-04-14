export type Destination = {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  image: string;
  priceFrom: number;
  rating: number;
  days: number;
  country: string;
};

export type SearchParams = {
  destination: string;
  checkIn: string;
  checkOut: string;
  travelers: number;
};

export type Testimonial = {
  id: number;
  name: string;
  location: string;
  rating: number;
  review: string;
  avatar: string;
};

export type JourneyStep = {
  id: number;
  title: string;
  description: string;
};
