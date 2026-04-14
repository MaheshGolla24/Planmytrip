import type { Metadata } from 'next';
import { Caveat, Manrope } from 'next/font/google';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { PlannerProvider } from '@/components/PlannerContext';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
});

export const metadata: Metadata = {
  title: 'PlanMyTour - Customize Your Perfect Trip',
  description: 'Build your dream vacation for Couples, Family, Friends, Solo & Seniors',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${caveat.variable} antialiased`}>
        <PlannerProvider>
          <Navbar />
          {children}
          <Footer />
        </PlannerProvider>
      </body>
    </html>
  );
}