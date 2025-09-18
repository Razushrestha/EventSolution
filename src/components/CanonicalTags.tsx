import Head from "next/head";

export default function CanonicalTags() {
  return (
    <Head>
      {/* Primary Canonical URL */}
      <link rel="canonical" href="https://eventsolutions.com.np" />
      
      {/* Alternative Language Versions */}
      <link rel="alternate" hrefLang="en" href="https://eventsolutions.com.np/en" />
      <link rel="alternate" hrefLang="ne" href="https://eventsolutions.com.np/ne" />
      <link rel="alternate" hrefLang="x-default" href="https://eventsolutions.com.np" />
      
      {/* Service-Specific Canonical URLs */}
      <link rel="alternate" href="https://eventsolutions.com.np/services/weddings" title="Wedding Planning Services" />
      <link rel="alternate" href="https://eventsolutions.com.np/services/corporate" title="Corporate Event Management" />
      <link rel="alternate" href="https://eventsolutions.com.np/services/birthdays" title="Birthday Party Planning" />
      <link rel="alternate" href="https://eventsolutions.com.np/services/baby-showers" title="Baby Shower Planning" />
      
      {/* Location-Based Canonical URLs */}
      <link rel="alternate" href="https://eventsolutions.com.np/kathmandu" title="Event Management in Kathmandu" />
      <link rel="alternate" href="https://eventsolutions.com.np/pokhara" title="Event Management in Pokhara" />
      <link rel="alternate" href="https://eventsolutions.com.np/lalitpur" title="Event Management in Lalitpur" />
      <link rel="alternate" href="https://eventsolutions.com.np/bhaktapur" title="Event Management in Bhaktapur" />
      <link rel="alternate" href="https://eventsolutions.com.np/chitwan" title="Event Management in Chitwan" />
      
      {/* Mobile-Specific Canonical */}
      <link rel="alternate" media="only screen and (max-width: 640px)" href="https://eventsolutions.com.np/mobile" />
      
      {/* AMP Versions */}
      <link rel="amphtml" href="https://eventsolutions.com.np/amp" />
      
      {/* RSS/Atom Feeds */}
      <link rel="alternate" type="application/rss+xml" title="Event Solutions Blog RSS Feed" href="https://eventsolutions.com.np/blog/rss.xml" />
      <link rel="alternate" type="application/atom+xml" title="Event Solutions Blog Atom Feed" href="https://eventsolutions.com.np/blog/atom.xml" />
      <link rel="alternate" type="application/rss+xml" title="Latest Events RSS Feed" href="https://eventsolutions.com.np/events/rss.xml" />
      
      {/* OpenSearch */}
      <link rel="search" type="application/opensearchdescription+xml" title="Event Solutions Search" href="/opensearch.xml" />
      
      {/* Pagination */}
      <link rel="first" href="https://eventsolutions.com.np/blog/page/1" />
      <link rel="prev" href="https://eventsolutions.com.np/blog/page/1" />
      <link rel="next" href="https://eventsolutions.com.np/blog/page/3" />
      <link rel="last" href="https://eventsolutions.com.np/blog/page/10" />
      
      {/* Related/Alternative Resources */}
      <link rel="alternate" type="application/pdf" href="https://eventsolutions.com.np/brochure.pdf" title="Event Solutions Services Brochure" />
      <link rel="alternate" type="application/json" href="https://eventsolutions.com.np/api/services.json" title="Services API" />
      
      {/* Pre-connections for Performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="preconnect" href="https://www.google-analytics.com" />
      <link rel="preconnect" href="https://www.googletagmanager.com" />
      
      {/* DNS Prefetch */}
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.gstatic.com" />
      <link rel="dns-prefetch" href="//www.google-analytics.com" />
      <link rel="dns-prefetch" href="//connect.facebook.net" />
      <link rel="dns-prefetch" href="//platform.twitter.com" />
      <link rel="dns-prefetch" href="//www.youtube.com" />
      <link rel="dns-prefetch" href="//cdnjs.cloudflare.com" />
      
      {/* Preload Critical Resources */}
      <link rel="preload" href="/fonts/inter-var.woff2" as="font" type="font/woff2" crossOrigin="" />
      <link rel="preload" href="/hero-image.webp" as="image" type="image/webp" />
      <link rel="preload" href="/critical-styles.css" as="style" />
      
      {/* Prefetch Next Page Resources */}
      <link rel="prefetch" href="/about" />
      <link rel="prefetch" href="/services" />
      <link rel="prefetch" href="/contact" />
      <link rel="prefetch" href="/gallery" />
      
      {/* License and Legal */}
      <link rel="license" href="https://eventsolutions.com.np/terms" />
      <link rel="terms-of-service" href="https://eventsolutions.com.np/terms" />
      <link rel="privacy-policy" href="https://eventsolutions.com.np/privacy" />
      
      {/* External Profile Links */}
      <link rel="me" href="https://www.facebook.com/eventsolutionsnp" />
      <link rel="me" href="https://www.instagram.com/eventsolutionsnp" />
      <link rel="me" href="https://www.linkedin.com/company/event-solutions-nepal" />
      <link rel="me" href="https://twitter.com/eventsolutionsnp" />
      <link rel="me" href="https://www.youtube.com/c/eventsolutionsnp" />
      
      {/* Business Verification */}
      <link rel="author" href="https://eventsolutions.com.np/about" />
      <link rel="publisher" href="https://eventsolutions.com.np" />
      <link rel="copyright" href="https://eventsolutions.com.np/copyright" />
      
      {/* Archive Pages */}
      <link rel="archives" href="https://eventsolutions.com.np/blog/archive" />
      <link rel="archives" href="https://eventsolutions.com.np/events/archive" />
      <link rel="archives" href="https://eventsolutions.com.np/gallery/archive" />
      
      {/* Help and Support */}
      <link rel="help" href="https://eventsolutions.com.np/help" />
      <link rel="support" href="https://eventsolutions.com.np/support" />
      <link rel="contact" href="https://eventsolutions.com.np/contact" />
      
      {/* EditURI for CMS */}
      <link rel="EditURI" type="application/rsd+xml" title="RSD" href="https://eventsolutions.com.np/rsd.xml" />
      
      {/* Pingback */}
      <link rel="pingback" href="https://eventsolutions.com.np/xmlrpc.php" />
      
      {/* Shortlink */}
      <link rel="shortlink" href="https://eventsolutions.com.np" />
      
      {/* App Links for Deep Linking */}
      <meta property="al:android:url" content="eventsolutions://home" />
      <meta property="al:android:package" content="com.eventsolutions.app" />
      <meta property="al:android:app_name" content="Event Solutions" />
      <meta property="al:ios:url" content="eventsolutions://home" />
      <meta property="al:ios:app_store_id" content="123456789" />
      <meta property="al:ios:app_name" content="Event Solutions" />
      <meta property="al:web:url" content="https://eventsolutions.com.np" />
      
      {/* Additional Meta for Comprehensive SEO */}
      <meta name="google-site-verification" content="your-google-verification-code" />
      <meta name="msvalidate.01" content="your-bing-verification-code" />
      <meta name="yandex-verification" content="your-yandex-verification-code" />
      <meta name="p:domain_verify" content="your-pinterest-verification-code" />
      <meta name="facebook-domain-verification" content="your-facebook-verification-code" />
      
      {/* Geographic Targeting */}
      <meta name="geo.region" content="NP-3" />
      <meta name="geo.placename" content="Kathmandu, Nepal" />
      <meta name="geo.position" content="27.7172;85.3240" />
      <meta name="ICBM" content="27.7172, 85.3240" />
      
      {/* Dublin Core Metadata */}
      <meta name="DC.title" content="Event Solutions - Best Event Management Company in Nepal" />
      <meta name="DC.creator" content="Event Solutions Team" />
      <meta name="DC.subject" content="Event Management, Wedding Planning, Corporate Events, Nepal" />
      <meta name="DC.description" content="Leading event management company in Nepal and Kathmandu" />
      <meta name="DC.publisher" content="Event Solutions" />
      <meta name="DC.contributor" content="Event Solutions Team" />
      <meta name="DC.date" content="2025-09-17" />
      <meta name="DC.type" content="Text" />
      <meta name="DC.format" content="text/html" />
      <meta name="DC.identifier" content="https://eventsolutions.com.np" />
      <meta name="DC.language" content="en" />
      <meta name="DC.coverage" content="Nepal" />
      <meta name="DC.rights" content="© 2025 Event Solutions. All rights reserved." />
    </Head>
  );
}