import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '🎉 Event Services Nepal | Wedding, Corporate & Party Planning | EventSolutions',
  description: '🏆 Professional Event Services in Nepal & Kathmandu! ⭐ Weddings, Corporate Events, Birthday Parties, Cultural Shows. 500+ Events, 98% Satisfaction. Call +977-9841-234567 📞',
  keywords: [
    'event services Nepal',
    'event management Kathmandu',
    'wedding planner Nepal',
    'corporate events Kathmandu',
    'birthday party planning Nepal',
    'event organizer Nepal',
    'professional event services',
    'Nepal event company',
    'Kathmandu wedding planner',
    'event management services'
  ],
  authors: [{ name: 'EventSolutions Nepal' }],
  creator: 'EventSolutions Nepal',
  publisher: 'EventSolutions Nepal',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: '🎉 Event Services Nepal | Wedding, Corporate & Party Planning',
    description: '🏆 Professional Event Services in Nepal & Kathmandu! ⭐ Weddings, Corporate Events, Birthday Parties. 500+ Events, 98% Satisfaction. Call +977-9841-234567 📞',
    url: 'https://eventsolutions.com.np/services',
    siteName: 'EventSolutions Nepal',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '🎉 Event Services Nepal | Wedding, Corporate & Party Planning',
    description: '🏆 Professional Event Services in Nepal & Kathmandu! ⭐ Weddings, Corporate Events, Birthday Parties. 500+ Events, 98% Satisfaction.',
    creator: '@EventSolutionsNP',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}