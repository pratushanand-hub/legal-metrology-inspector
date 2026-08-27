import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { DemoModeBanner } from '@/components/layout/DemoModeBanner';
import { DisclaimerBanner } from '@/components/layout/DisclaimerBanner';

export const metadata: Metadata = {
  title: 'Legal Metrology Compliance Inspector | SIH 2026',
  description: 'AI & Computer Vision compliance verification system for Packaged Commodities under Legal Metrology Rules, 2011.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <DemoModeBanner />
        <DisclaimerBanner />
        <div className="flex-1 flex">
          <Sidebar />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
