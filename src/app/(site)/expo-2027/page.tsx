import type { Metadata } from "next";
import { ExpoVolunteersLanding } from "@/components/expo/ExpoVolunteersLanding";

const title = "Smeštaj za EXPO 2027 volontere | Accommodation for EXPO 2027 volunteers — BJ Residence";
const description =
  "EXPO 2027 volunteer in Belgrade? Your own cabin, all-inclusive: €225 a month instead of €260 for volunteers staying the whole EXPO. Smeštaj za volontere: 225 € mesečno za ceo EXPO.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/expo-2027" },
  openGraph: { title, description, url: "/expo-2027", type: "website", images: ["/images/gallery/kabina.webp"] },
};

export default function Expo2027Page() {
  return <ExpoVolunteersLanding />;
}
