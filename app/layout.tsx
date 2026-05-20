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
  title: 'Zihan — Short-Form Video Editor & Retention-Focused Content Operator',
  description:
    'Zihan is a short-form video editor and content operator creating retention-focused Reels, TikToks, Shorts, talking-head edits, podcast clips, and agency white-label video edits.',
  keywords:
    'short-form video editor, retention-focused editing, Instagram Reels editor, TikTok video editor, YouTube Shorts editor, talking-head video editing, podcast repurposing, social media video editor, content operator, agency white-label video editing',
  authors: [{ name: 'Sayeed Sabit Zihan' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Zihan — Short-Form Video Editor',
    description:
      'Retention-focused short-form video editing for creators, personal brands, and agencies.',
    type: 'website',
    images: [
      {
        url: '/assets/og-preview.jpg',
        alt: 'Zihan — Short-Form Video Editor Portfolio Preview',
      },
    ],
    siteName: 'Zihan Editor',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zihan — Short-Form Video Editor',
    description:
      'Retention-focused short-form video editing for creators, personal brands, and agencies.',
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
              jobTitle: 'Short-Form Video Editor',
              description:
                'Retention-focused short-form video editor and content operator specializing in Instagram Reels, TikTok, YouTube Shorts, talking-head edits, and podcast repurposing.',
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
                'Retention editing',
                'Instagram Reels',
                'TikTok editing',
                'YouTube Shorts',
                'Podcast repurposing',
                'Talking-head video editing',
                'Agency white-label editing',
                'Content operation',
                'Social media video production',
              ],
              offers: {
                '@type': 'Offer',
                name: 'Short-Form Video Editing Services',
                description:
                  'Retention-focused Reels, TikToks, Shorts, podcast clips, talking-head edits, and agency white-label video editing.',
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
