import Link from 'next/link';
import PageShell from '@/components/PageShell';

type SearchPageProps = {
  searchParams: Promise<{
    destination?: string;
    checkIn?: string;
    checkOut?: string;
    travelers?: string;
    travellers?: string;
    duration?: string;
    departureCity?: string;
    departureDate?: string;
    cities?: string;
    userName?: string;
    email?: string;
    phone?: string;
  }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const userName = (params.userName ?? '').trim();

  return (
    <PageShell innerClassName="mx-auto min-h-[60vh] w-full max-w-7xl px-4 py-8 md:px-8 md:py-12">
      <section className="glass rounded-4xl border border-white/40 p-6 text-center shadow-[0_30px_80px_-45px_rgba(15,23,42,0.45)] md:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700/80">Trip submitted</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
          Thank you{userName ? `, ${userName}` : ''}!
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 md:text-base">
          Your request has been received successfully. Our travel team will contact you soon with your personalized trip plan.
        </p>

        <Link href="/" className="mt-8 inline-block text-sm font-semibold text-emerald-700 hover:text-emerald-800">
          Plan another trip
        </Link>
      </section>
    </PageShell>
  );
}
