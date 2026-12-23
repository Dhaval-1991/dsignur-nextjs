import './globals.css';
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { IBM_Plex_Mono } from 'next/font/google';
import { Caveat } from 'next/font/google';
import { Bricolage_Grotesque } from 'next/font/google';
import { Providers } from './providers';
import { SiteShell } from '@/components/site/SiteShell';
import { siteConfig } from '@/data/site';

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-caveat',
  display: 'swap',
});

const heroDisplay = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-hero-display',
  display: 'swap',
  fallback: ['Space Grotesk', 'Geist', 'sans-serif'],
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: '/my-fevicon-black.png', type: 'image/png' },
    ],
    apple: [
      { url: '/my-fevicon-black.png', type: 'image/png' },
    ],
    shortcut: '/my-fevicon-black.png',
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${ibmPlexMono.variable} ${caveat.variable} ${heroDisplay.variable}`}>
      <head>
        <link rel="icon" href="/my-fevicon-black.png" type="image/png" />
        <link rel="apple-touch-icon" href="/my-fevicon-black.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&display=swap" rel="stylesheet" />

        <link href="https://fonts.googleapis.com/css2?family=Reddit+Sans:ital,wght@0,200..900;1,200..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans bg-background text-foreground antialiased">
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
