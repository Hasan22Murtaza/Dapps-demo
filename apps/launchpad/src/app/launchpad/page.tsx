import { Navbar } from "@/components/Navbar";
import Launchpad from "@/components/launchpad";

const LaunchpadPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Launchpad />
    </div>
  );
};

export default LaunchpadPage;