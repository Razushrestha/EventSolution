import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Event Gallery Nepal | Wedding Photos Kathmandu | Corporate Event Pictures",
  description: "📸 View 500+ stunning event photos! Best wedding gallery Kathmandu, corporate events, parties & celebrations in Nepal. Professional photography. Book your event now!",
  keywords: ["event photography nepal", "wedding gallery kathmandu", "corporate event photos nepal", "celebration pictures kathmandu", "event photos nepal"],
  openGraph: {
    title: "Event Gallery Nepal | Wedding Photos Kathmandu | Best Event Pictures",
    description: "View 500+ stunning event photos! Wedding gallery, corporate events, parties & celebrations in Nepal. Professional photography by Event Solutions.",
  },
  twitter: {
    title: "Event Gallery Nepal | Wedding Photos Kathmandu",
    description: "View 500+ stunning event photos! Wedding gallery, corporate events, parties & celebrations in Nepal. Professional photography.",
  }
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}