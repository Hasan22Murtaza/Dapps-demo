import { Navbar } from "@/components/Navbar";
import HeroSection from "@/components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
    </div>
  );
}
