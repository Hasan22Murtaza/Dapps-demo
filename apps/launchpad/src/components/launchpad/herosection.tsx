import { Button } from "@/components/ui/button";
import TokenTable from "./tokentable";

const HeroSection = () => {
  return (
    <div className="space-y-12">
      {/* Hero Cards Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Launch Your Project Card */}
        <div className="bg-gradient-to-br from-pink-50 to-orange-50 rounded-3xl p-8 space-y-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-black leading-tight">
              Launch your<br />project your way
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Choose Raise Mode for KYC-backed credibility, or<br />
              Speed Launch for instant, bonding-curve liquidity
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button className="bg-black text-white hover:bg-gray-800 px-6 py-3 rounded-lg font-medium">
              Speed Launch
            </Button>
            <Button className="bg-orange-500 text-white hover:bg-orange-600 px-6 py-3 rounded-lg font-medium">
              Start a Raise
            </Button>
          </div>
        </div>

        {/* Discover Card */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 space-y-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-black leading-tight">
              Discover<br />the next big thing
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Browse verified raises and lightning-fast speed<br />
              launches across Keeta, Solana, Base, BSC, and<br />
              Ethereum
            </p>
          </div>
          <Button className="bg-orange-500 text-white hover:bg-orange-600 px-6 py-3 rounded-lg font-medium w-full sm:w-auto">
            Explore Projects
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-3 justify-center">
        <Button className="bg-[#FA886D] text-white hover:bg-[#FA7A5C] border-none px-6 py-2 rounded-full">
          Speed Launches
        </Button>
        <Button variant="outline" className="bg-white text-black border-gray-300 hover:bg-gray-50 px-6 py-2 rounded-full">
          Raise (Institutional IDO)
        </Button>
        <Button variant="outline" className="bg-white text-black border-gray-300 hover:bg-gray-50 px-6 py-2 rounded-full">
          Trending Today
        </Button>
        <Button variant="outline" className="bg-white text-black border-gray-300 hover:bg-gray-50 px-6 py-2 rounded-full">
          Recently Listed
        </Button>
      </div>

      {/* Search Bar */}
      <div className="max-w-md mx-auto">
        <div className="relative">
          <input
            type="text"
            placeholder="Search name or address"
            className="w-full pl-4 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white text-black"
          />
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 justify-center">
        <Button className="bg-green-500 text-white hover:bg-green-600 px-4 py-2 rounded-lg">
          Speed Launch
        </Button>
        <Button variant="outline" className="bg-white text-black border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg">
          Raise
        </Button>
      </div>

      {/* Token Table */}
      <TokenTable />
    </div>
  );
};

export default HeroSection;
