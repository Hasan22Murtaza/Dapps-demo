import { Button } from "@/components/ui/button";
import { Zap, TrendingUp } from "lucide-react";

const HeroCards = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
      {/* Launch Project Card */}
      <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-8 border border-pink-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Launch your project your way
        </h2>
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Choose Raise Mode for KYC-backed credibility, or Speed Launch for instant, bonding-curve liquidity.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            variant="outline"
            className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-white border-gray-800 hover:bg-gray-900"
          >
            <Zap className="h-5 w-5" />
            Speed Launch
          </Button>
          <Button className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white border-orange-500 hover:bg-orange-600">
            Start a Raise
          </Button>
        </div>
      </div>

      {/* Discover Projects Card */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Discover the next big thing
        </h2>
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Browse verified raises and lightning-fast speed launches across Keeta, Solana, Base, BSC, and Ethereum.
        </p>
        <Button className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white border-orange-500 hover:bg-orange-600">
          <TrendingUp className="h-5 w-5" />
          Explore Projects
        </Button>
      </div>
    </div>
  );
};

export default HeroCards;
