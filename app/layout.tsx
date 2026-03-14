import type { Metadata } from 'next';
import { AppProviders } from '@/lib/providers';

import './globals.css';

export const metadata: Metadata = {
  title: 'SurgiFlow',
  description: 'AI Powered Perioperative Management Platform'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
