import type { Metadata } from 'next';
import { Bebas_Neue, DM_Sans, Caveat, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
  weight: ['400', '500'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://zihanedits.vercel.app'),
  title: 'Zihan — Video Editor & Designer',
  description:
    'Zihan is a video editor and designer creating retention-focused short-form and long-form video — Reels, TikToks, Shorts, and full YouTube videos — with thumbnail and brand design support for creators, brands, and agencies.',
  keywords:
    'video editor and designer, long-form video editor, YouTube video editor, short-form video editor, retention-focused editing, Instagram Reels editor, TikTok video editor, YouTube Shorts editor, thumbnail design, brand identity, talking-head video editing, podcast repurposing, agency white-label video editing',
  authors: [{ name: 'Sayeed Sabit Zihan' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Zihan — Video Editor & Designer',
    description:
      'Retention-focused short-form and long-form video editing, plus design support, for creators, brands, and agencies.',
    type: 'website',
    images: [
      {
        url: '/assets/og-preview.jpg',
        alt: 'Zihan — Video Editor & Designer Portfolio Preview',
      },
    ],
    siteName: 'Zihan Editor',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zihan — Video Editor & Designer',
    description:
      'Retention-focused short-form and long-form video editing, plus design support, for creators, brands, and agencies.',
    images: ['/assets/og-preview.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${dmSans.variable} ${caveat.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://i.ytimg.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Sayeed Sabit Zihan',
              alternateName: 'Zihan',
              jobTitle: 'Video Editor & Designer',
              description:
                'Video editor and designer specializing in retention-focused short-form and long-form video — Instagram Reels, TikTok, YouTube Shorts, and full YouTube videos — with thumbnail and brand design support.',
              email: 'mailto:12zihan34@gmail.com',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Dhaka',
                addressCountry: 'BD',
              },
              sameAs: [
                'https://www.instagram.com/zihan.canedit/',
                'https://cal.com/zihanedits/strategy',
              ],
              knowsAbout: [
                'Short-form video editing',
                'Long-form video editing',
                'YouTube video editing',
                'Retention editing',
                'Instagram Reels',
                'TikTok editing',
                'YouTube Shorts',
                'Podcast repurposing',
                'Talking-head video editing',
                'Thumbnail design',
                'Brand identity design',
                'Agency white-label editing',
              ],
              offers: {
                '@type': 'Offer',
                name: 'Video Editing & Design Services',
                description:
                  'Retention-focused short-form and long-form video editing — Reels, TikToks, Shorts, and full YouTube videos — with thumbnail, banner, and brand design support.',
                areaServed: 'Worldwide',
                availableLanguage: 'English',
              },
            }),
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
