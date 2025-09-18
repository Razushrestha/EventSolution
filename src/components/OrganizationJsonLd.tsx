// Server component for SEO JSON-LD
export default function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Eventify",
          url: "https://example.com",
          sameAs: [
            "https://facebook.com/yourpage",
            "https://instagram.com/yourpage",
            "https://x.com/yourpage",
          ],
        }),
      }}
    />
  );
}
