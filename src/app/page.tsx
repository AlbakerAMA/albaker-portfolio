import Navigation from "@/components/layout/Navigation";
import Hero from "@/components/hero/Hero";
import AboutSection from "@/components/about/AboutSection";
import Capabilities from "@/components/capabilities/Capabilities";
import WorkSection from "@/components/work/WorkSection";
import TimelineSection from "@/components/experience/TimelineSection";
import SlidingTicker from "@/components/marquees/SlidingTicker";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main className="relative w-full min-h-screen bg-main text-sec overflow-x-hidden">
      <Navigation />
      <Hero />
      <AboutSection />
      <Capabilities />
      <WorkSection />
      <TimelineSection />
      <SlidingTicker />
      <Footer />
    </main>
  );
}
