import FeaturedTokens from "@/components/FeaturedTokens";
import HeroSection from "@/components/Hero";
import LaunchToken from "@/components/LaunchToken";
import { Navbar } from "@/components/Navbar";
import FAQSection from "@/components/FAQ";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-white border-b-2 border-gray-200">
        <Navbar />
      </div>
      <HeroSection />
      <FeaturedTokens />
      <LaunchToken />
      <FAQSection />
    </div>
  );
}
