import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Newsreader } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://anzedragar.com'),
  title: 'Anže Dragar — Full Stack & Lead Backend Engineer',
  description:
    'Full Stack & Lead Backend Engineer with 10 years of experience in Node.js, TypeScript, C#, ASP.NET, PostgreSQL, AWS, and AI-accelerated engineering workflows.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://anzedragar.com',
    siteName: 'Anže Dragar',
    title: 'Anže Dragar — Full Stack & Lead Backend Engineer',
    description:
      '10 years building high-throughput backend systems and AI-accelerated full-stack products. Interactive portfolio.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anže Dragar — Full Stack & Lead Backend Engineer',
    description:
      '10 years building high-throughput backend systems and AI-accelerated full-stack products.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
