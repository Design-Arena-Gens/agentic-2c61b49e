import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'EarnFlow | Smarter Ways to Grow Income',
  description:
    'Discover actionable earning strategies, optimized plans, and curated resources to unlock sustainable income growth tailored to your goals.',
  metadataBase: new URL('https://agentic-2c61b49e.vercel.app'),
  openGraph: {
    title: 'EarnFlow | Smarter Ways to Grow Income',
    description:
      'Discover actionable earning strategies, optimized plans, and curated resources to unlock sustainable income growth tailored to your goals.',
    url: 'https://agentic-2c61b49e.vercel.app',
    siteName: 'EarnFlow',
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EarnFlow | Smarter Ways to Grow Income',
    description:
      'Discover actionable earning strategies, optimized plans, and curated resources to unlock sustainable income growth tailored to your goals.'
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
