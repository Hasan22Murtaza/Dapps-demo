import { Navbar } from "@/components/Navbar";
import Launchpad from "@/components/launchpad";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Launchpad />
    </div>
  );
}
