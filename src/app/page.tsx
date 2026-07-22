import Hero from "@/components/sections/Hero";
import ClientStrip from "@/components/sections/ClientStrip";
import FeaturedWork from "@/components/sections/FeaturedWork";
import StudioStatement from "@/components/sections/StudioStatement";
import ServicesSection from "@/components/sections/ServicesSection";
import InsightsSection from "@/components/sections/InsightsSection";
import SprintNowBanner from "@/components/sections/SprintNowBanner";
import HueMadeSection from "@/components/sections/HueMadeSection";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientStrip />
      <StudioStatement />
      <FeaturedWork />
      <ServicesSection />
      <HueMadeSection />
      <SprintNowBanner />
      <InsightsSection />
      <CTA />
    </>
  );
}
