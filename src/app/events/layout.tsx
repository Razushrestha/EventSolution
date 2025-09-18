import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upcoming Events Nepal 2025 | Corporate Events Kathmandu | Wedding Shows",
  description: "🎉 6 Upcoming Events in Nepal 2025! Corporate summits, wedding galas, concerts & cultural festivals in Kathmandu. Book tickets now! Early bird discounts available.",
  keywords: ["upcoming events nepal 2025", "events kathmandu december", "corporate events nepal", "wedding events kathmandu", "concerts nepal 2025"],
  openGraph: {
    title: "Upcoming Events Nepal 2025 | Corporate Events Kathmandu",
    description: "6 Upcoming Events in Nepal 2025! Corporate summits, wedding galas, concerts & cultural festivals in Kathmandu. Book tickets now!",
  },
  twitter: {
    title: "Upcoming Events Nepal 2025 | Corporate Events Kathmandu",
    description: "6 Upcoming Events in Nepal 2025! Corporate summits, wedding galas, concerts & cultural festivals in Kathmandu. Book tickets now!",
  }
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}