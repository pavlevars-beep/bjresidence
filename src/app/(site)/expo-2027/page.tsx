import type { Metadata } from "next";
import { ExpoVolunteersLanding } from "@/components/expo/ExpoVolunteersLanding";

const title = "Smeštaj za EXPO 2027 volontere | Accommodation for EXPO 2027 volunteers — BJ Residence";
const description =
  "EXPO 2027 volunteer in Belgrade? Your own cabin, all-inclusive monthly price and 10% off for confirmed volunteers: €225 instead of €250. Smeštaj za volontere uz 10% popusta.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/expo-2027" },
  openGraph: { title, description, url: "/expo-2027", type: "website", images: ["/images/gallery/kabina.webp"] },
};

export default function Expo2027Page() {
  return <ExpoVolunteersLanding />;
}
