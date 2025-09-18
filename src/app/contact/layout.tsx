import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Event Solutions Nepal | Free Consultation | Call +977-1-4123456",
  description: "📞 Get FREE event planning consultation in Kathmandu! Best wedding planners & corporate event organizers Nepal. Call +977-1-4123456 or WhatsApp +977-9841234567. 24/7 support!",
  keywords: ["contact event planner nepal", "event consultation kathmandu free", "wedding planner contact nepal", "event management inquiry kathmandu", "event company phone number"],
  openGraph: {
    title: "Contact Event Solutions Nepal | Free Consultation | Call Today",
    description: "Get FREE event planning consultation in Kathmandu! Best wedding planners & corporate event organizers Nepal. Call +977-1-4123456. 24/7 support!",
  },
  twitter: {
    title: "Contact Event Solutions Nepal | Free Consultation", 
    description: "Get FREE event planning consultation in Kathmandu! Best wedding planners & corporate event organizers Nepal. Call +977-1-4123456.",
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}