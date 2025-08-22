import { Navbar } from "@/components/Navbar";
import SubTabs from "@/components/subtabs";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <SubTabs />
    </div>
  );
}
