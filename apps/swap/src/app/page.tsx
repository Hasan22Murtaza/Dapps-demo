import FeaturedTokens from "@/components/FeaturedTokens";
import HeroSection from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-white border-b-2 border-gray-200">
        <Navbar />
      </div>
      <HeroSection />
      <FeaturedTokens />
    </div>
  );
}
