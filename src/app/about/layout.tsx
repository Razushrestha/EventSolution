import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Event Solutions Team | Top Event Planners Nepal | 24 Expert Staff",
  description: "👥 Meet Nepal's #1 event planning team! 24 expert professionals including wedding planners, corporate event managers & technical specialists. 10+ years experience in Kathmandu. Free consultation!",
  keywords: ["event management team nepal", "wedding planners kathmandu staff", "corporate event team nepal", "event planning professionals kathmandu", "best event planners nepal"],
  openGraph: {
    title: "About Event Solutions Team | Top Event Planners Nepal", 
    description: "Meet Nepal's #1 event planning team! 24 expert professionals with 10+ years experience creating unforgettable celebrations in Kathmandu.",
  },
  twitter: {
    title: "About Event Solutions Team | Top Event Planners Nepal",
    description: "Meet Nepal's #1 event planning team! 24 expert professionals with 10+ years experience creating unforgettable celebrations.",
  }
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}