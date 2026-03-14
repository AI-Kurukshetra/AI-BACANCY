import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';

import { AppProviders } from '@/lib/providers';

import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700']
});

export const metadata: Metadata = {
  title: 'SurgiFlow',
  description: 'AI Powered Perioperative Management Platform'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={manrope.className}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
