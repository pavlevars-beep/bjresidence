import { Hero } from "@/components/sections/Hero";
import { QuickDistances } from "@/components/sections/QuickDistances";
import { WhyUs } from "@/components/sections/WhyUs";
import { ExpoPromo } from "@/components/sections/ExpoPromo";
import { Manifesto } from "@/components/sections/Manifesto";
import { Gallery } from "@/components/sections/Gallery";
import { PersonalUnit } from "@/components/sections/PersonalUnit";
import { Included } from "@/components/sections/Included";
import { Location } from "@/components/sections/Location";
import { BookingForm } from "@/components/sections/BookingForm";
import { Companies } from "@/components/sections/Companies";
import { HouseRules } from "@/components/sections/HouseRules";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickDistances />
      <ExpoPromo />
      <Gallery />
      <WhyUs />
      <Manifesto />
      <PersonalUnit />
      <Included />
      <Location />
      <BookingForm />
      <Companies />
      <HouseRules />
      <Faq />
      <FinalCta />
    </>
  );
}
