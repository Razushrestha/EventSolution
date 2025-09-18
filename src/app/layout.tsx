// layout is a Server Component - keep no "use client" directive here
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import OrganizationJsonLd from "../components/OrganizationJsonLd";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Best Event Management Company Nepal | Wedding Planners Kathmandu | Event Solutions",
    template: "%s | Event Solutions Nepal",
  },
  description: "🏆 #1 Event Management Company in Nepal & Kathmandu! ✨ Professional wedding planning, corporate events & celebrations. 10+ years experience. Free consultation. Call +977-1-4123456 today!",
  // Alternative meta descriptions for different purposes
  other: {
    seasonal: "🌟 Nepal's Most Trusted Event Planners Since 2015! Winter weddings, New Year parties & corporate events in Kathmandu. 24/7 planning support. Book your 2025 celebration now!",
    service_focused: "Wedding Ceremonies • Corporate Galas • Birthday Parties • Cultural Events in Nepal 🇳🇵 Expert event management team Kathmandu. Free venue consultation. Call +977-1-4123456",
    location_specific: "Kathmandu's Premier Event Planning Company! 🏔️ Specializing in destination weddings, corporate conferences & cultural celebrations across Nepal. International standards, local expertise.",
    urgency_driven: "⏰ BOOK NOW: Nepal's #1 Event Company! Limited 2025 slots available. Wedding planning, corporate events & parties in Kathmandu. Free consultation ends soon. Call today!",
    luxury_focused: "✨ Luxury Event Planning Services Nepal | High-End Weddings Kathmandu | VIP Corporate Events | Exclusive venue partnerships. Where dreams become extraordinary celebrations."
  },
  keywords: [
    "best event management company in nepal",
    "top event management company in nepal", 
    "top 10 event management company in nepal",
    "event organizer in nepal",
    "event management companies in nepal",
    "event company in nepal",
    "top event management companies in nepal",
    "event management company in nepal",
    "best event management companies in nepal",
    "event management company in kathmandu",
    "event management business in nepal",
    "national event management companies",
    "company event names",
    "wedding planners in nepal",
    "corporate event organizers nepal",
    "party planners kathmandu",
    "event planning services nepal",
    "professional event management nepal",
    "event solutions",
    "event company near me",
    "event management kathmandu",
    "event companies near me hiring",
    "event companies near me jobs",
    "event companies near me open now",
    "event management near me",
    "event management near me for birthday party",
    "event business near me",
    "event management near me within 1.6 km",
    "event management near me within 8.1 km",
    "event management near me open now",
    "event management near me within 800m",
    "event management near me for baby shower",
    "event management near me within 400m",
    "event firms near me",
    "av event companies near me",
    "company event activities near me",
    "event hire companies near me",
    "party event companies near me",
    "special event companies near me",
    "event solution pvt. ltd",
    "event company near by me",
    "event management near by me",
    "event management company near by me",
    "event management near me for birthday",
    "event management course near by me",
    "event management college near by me",
    "corporate event entertainment near me",
    "corporate event companies near me",
    "event decoration company near me",
    "event design companies near me",
    "event management event management company near me",
    "event coming up near me",
    "what is an events company",
    "event management near me for wedding",
    "business events near me free",
    "name for event companies",
    "event production companies near me",
    "event planning companies near me hiring",
    "event management jobs near me in the last 3 days",
    "event insurance companies near me",
    "company event ideas near me",
    "job in event management company near me",
    "company event ideas for employees near me",
    "event management near me jobs",
    "event company jobs near me",
    "event management jobs in nepal",
    "event lighting companies near me",
    "live event companies near me",
    "live event card events",
    "event management company near me",
    "event management nepal",
    "event management jobs near me part time",
    "event planning company near me",
    "event production company near me",
    "event planner companies near me",
    "event rental company near me",
    "event security companies near me",
    "event staffing companies near me",
    "event management near to me",
    "business events near me today",
    "event companies near me",
    "company event venues near me",
    "event management course near me with fees",
    "wedding event companies near me"
  ],
  applicationName: "Event Solutions",
  authors: [{ name: "Event Solutions Team" }],
  creator: "Event Solutions",
  publisher: "Event Solutions",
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
  icons: { icon: "/favicon.ico" },
  metadataBase: new URL("https://eventsolutions.com.np"),
  alternates: {
    canonical: "https://eventsolutions.com.np",
    languages: {
      'en-US': 'https://eventsolutions.com.np/en',
      'ne-NP': 'https://eventsolutions.com.np/ne',
    },
    media: {
      'only screen and (max-width: 768px)': 'https://eventsolutions.com.np/mobile',
    },
    types: {
      'application/rss+xml': [
        { url: 'https://eventsolutions.com.np/blog/rss.xml', title: 'Event Solutions Blog RSS' },
        { url: 'https://eventsolutions.com.np/events/rss.xml', title: 'Latest Events RSS' }
      ]
    }
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
    other: {
      'msvalidate.01': 'your-bing-verification-code',
      'facebook-domain-verification': 'your-facebook-verification-code'
    }
  },
  manifest: '/manifest.json',
  category: "Event Management",
  openGraph: {
    title: "Best Event Management Company Nepal | Wedding Planners Kathmandu",
    description: "🏆 #1 Event Management Company in Nepal & Kathmandu! Professional wedding planning, corporate events & celebrations. 10+ years experience. Free consultation available!",
    url: "https://eventsolutions.com.np",
    siteName: "Event Solutions",
    images: [
      { 
        url: "/og-image.jpg", 
        alt: "Event Solutions - Best Event Management Company in Nepal", 
        width: 1200, 
        height: 630,
        type: "image/jpeg"
      },
      {
        url: "/og-image-square.jpg",
        alt: "Event Solutions - Nepal's Premier Event Management",
        width: 400,
        height: 400,
        type: "image/jpeg"
      }
    ],
    type: "website",
    locale: "en_US",
    countryName: "Nepal",
    emails: ["info@eventsolutions.com.np", "contact@eventsolutions.com.np"],
    phoneNumbers: ["+977-1-4123456", "+977-9841234567"],
    faxNumbers: ["+977-1-4123457"],
    alternateLocale: ["ne_NP"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Event Management Company Nepal | Wedding Planners Kathmandu",
    description: "🏆 #1 Event Management Company in Nepal & Kathmandu! Professional wedding planning, corporate events & celebrations. 10+ years experience.",
    images: [
      {
        url: "/twitter-image.jpg",
        alt: "Event Solutions - Nepal's Top Event Management Company",
        width: 1200,
        height: 600
      }
    ],
    creator: "@eventsolutionsnp",
    site: "@eventsolutionsnp"
  },
  appleWebApp: {
    capable: true,
    title: "Event Solutions",
    statusBarStyle: "black-translucent",
    startupImage: [
      {
        url: "/apple-startup-640x1136.jpg",
        media: "(device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2)"
      },
      {
        url: "/apple-startup-750x1334.jpg", 
        media: "(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2)"
      },
      {
        url: "/apple-startup-1242x2208.jpg",
        media: "(device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3)"
      }
    ]
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  abstract: "💍 Premium Wedding Planners & Corporate Event Specialists in Nepal! 🎉 From intimate ceremonies to grand celebrations in Kathmandu. 500+ successful events. Award-winning team. Get instant quote!",
  classification: "Event Management, Wedding Planning, Corporate Events",
  referrer: "origin-when-cross-origin",
  bookmarks: [
    "https://eventsolutions.com.np/services/weddings",
    "https://eventsolutions.com.np/services/corporate",
    "https://eventsolutions.com.np/gallery",
    "https://eventsolutions.com.np/contact"
  ],
  archives: [
    "https://eventsolutions.com.np/blog/archive/2024",
    "https://eventsolutions.com.np/events/archive/2024"
  ],
};

/*
=== ALTERNATIVE SEO META DESCRIPTIONS FOR A/B TESTING ===

1. SEASONAL/TIMELY:
"🌟 Nepal's Most Trusted Event Planners Since 2015! Winter weddings, New Year parties & corporate events in Kathmandu. 24/7 planning support. Book your 2025 celebration now!"

2. SERVICE-FOCUSED:
"Wedding Ceremonies • Corporate Galas • Birthday Parties • Cultural Events in Nepal 🇳🇵 Expert event management team Kathmandu. Free venue consultation. Call +977-1-4123456"

3. LOCATION-SPECIFIC:
"Kathmandu's Premier Event Planning Company! 🏔️ Specializing in destination weddings, corporate conferences & cultural celebrations across Nepal. International standards, local expertise."

4. URGENCY-DRIVEN:
"⏰ BOOK NOW: Nepal's #1 Event Company! Limited 2025 slots available. Wedding planning, corporate events & parties in Kathmandu. Free consultation ends soon. Call today!"

5. LUXURY-FOCUSED:
"✨ Luxury Event Planning Services Nepal | High-End Weddings Kathmandu | VIP Corporate Events | Exclusive venue partnerships. Where dreams become extraordinary celebrations."

6. BENEFIT-HEAVY:
"💰 Save 30% on Events! Nepal's award-winning planners. 10+ years experience, 500+ happy clients. Wedding & corporate event specialists Kathmandu. Free quote in 24hrs!"

7. SOCIAL PROOF:
"⭐ 5-Star Rated Event Company Nepal! 500+ reviews, 1000+ successful events. Top wedding & corporate planners Kathmandu. Trusted by celebrities & Fortune 500 companies."

8. PROBLEM-SOLVING:
"Stressed about event planning? 😰➡️😊 Let Nepal's #1 event experts handle everything! Wedding, corporate & party planning Kathmandu. Guaranteed stress-free experience!"

9. COMPREHENSIVE SERVICES:
"Full-Service Event Management Nepal 🎯 Planning • Catering • Decoration • Entertainment • Photography | Weddings & Corporate Events Kathmandu | One-stop solution!"

10. EMOTIONAL/STORYTELLING:
"Creating magical moments since 2015 ✨ From your first dance to boardroom celebrations, we craft unforgettable experiences across Nepal. Your story, our expertise."
*/

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
  <body className={`${inter.variable} antialiased bg-clean-white dark:bg-black`}>
        {/* Skip link for accessibility */}
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 bg-white text-black dark:bg-black dark:text-white px-3 py-2 rounded-md shadow">
          Skip to content
        </a>
        <Navbar />
        <PageTransition>
          <main id="main" className="pt-20 min-h-[calc(100dvh-260px)]">
            {children}
          </main>
        </PageTransition>
        <Footer />
        {/* JSON-LD for Organization */}
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
