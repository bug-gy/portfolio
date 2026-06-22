import type { Metadata } from 'next';
import { Providers } from '@/components/providers/SessionProvider';
import { PlausibleAnalytics } from '@/components/analytics/PlausibleAnalytics';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Alex Chen | Computer Engineering Student',
    template: '%s | Alex Chen',
  },
  description:
    'Computer Engineering student passionate about embedded systems, robotics, 3D printing, and building at the intersection of hardware and software.',
  keywords: [
    'computer engineering',
    'embedded systems',
    'robotics',
    '3D printing',
    'portfolio',
    'hardware',
    'FPGA',
  ],
  authors: [{ name: 'Alex Chen' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Alex Chen Portfolio',
    title: 'Alex Chen | Computer Engineering Student',
    description:
      'Building at the intersection of hardware, software, and creativity.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alex Chen | Computer Engineering Student',
    description:
      'Building at the intersection of hardware, software, and creativity.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background font-body text-white/80 antialiased">
        <Providers>
          <PlausibleAnalytics />
          {children}
        </Providers>
      </body>
    </html>
  );
}
