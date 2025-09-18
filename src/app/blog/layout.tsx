import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Event Planning Blog Nepal | Wedding Tips Kathmandu | Corporate Event Guide",
  description: "📝 Expert event planning tips & wedding advice from Nepal's #1 event company! Free guides, checklists & latest trends. 50+ helpful articles. Plan your perfect event!",
  keywords: ["event planning tips nepal", "wedding planning blog kathmandu", "corporate event advice nepal", "celebration ideas kathmandu", "event planning guide nepal"],
  openGraph: {
    title: "Event Planning Blog Nepal | Wedding Tips Kathmandu", 
    description: "Expert event planning tips & wedding advice from Nepal's #1 event company! Free guides, checklists & latest trends for perfect celebrations.",
  },
  twitter: {
    title: "Event Planning Blog Nepal | Wedding Tips Kathmandu",
    description: "Expert event planning tips & wedding advice from Nepal's #1 event company! Free guides, checklists & latest trends.",
  }
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}