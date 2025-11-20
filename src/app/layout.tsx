import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Eventide - Crafting Unforgettable Experiences',
  description: 'Eventide is a premier, full-service event management company dedicated to crafting unforgettable experiences, from corporate conferences to vibrant festivals.',
  keywords: ['event planning', 'corporate events', 'festivals', 'conferences', 'event management'],
  authors: [{ name: 'Eventide' }],
  creator: 'Eventide',
  publisher: 'Eventide',
  openGraph: {
    title: 'Eventide - Crafting Unforgettable Experiences',
    description: 'From corporate conferences to vibrant festivals, Eventide brings your vision to life with passion and precision.',
    url: 'https://eventide.com',
    siteName: 'Eventide',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1603910234616-3b5f4a6be2b4?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'A vibrant event with a large crowd',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eventide - Crafting Unforgettable Experiences',
    description: 'We bring your vision to life with passion and precision.',
    creator: '@eventide',
    images: ['https://images.unsplash.com/photo-1603910234616-3b5f4a6be2b4?w=1200&h=630&fit=crop'],
  },
};

const fontBody = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

const fontHeadline = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-headline',
});

export default function RootLayout({
  children,
  params: {locale}
}: {
  children: ReactNode;
  params: {locale: string};
}) {
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning className="!scroll-smooth">
      <body className={cn(fontBody.variable, fontHeadline.variable, "font-body antialiased")}>
        {children}
      </body>
    </html>
  );
}