import React from "react";
import HeroModal from "./heroModal";

const HeroSection = () => {
  return (
    <div className="relative min-h-screen  overflow-hidden">
      <div className="relative flex items-end justify-center mt-24 px-6 py-8">
        <div className="max-w-4xl text-center">
          <h1 className="text-5xl lg:text-7xl font-bold text-[#FF886D] mb-2 leading-tight">
            Hyper-fast
          </h1>
          <h1 className="text-5xl lg:text-7xl font-bold text-black mb-2 leading-tight">
            chain-native swaps
          </h1>
          <p className="text-2xl lg:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Swap tokens deployed via HyperVent in seconds{" "}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <HeroModal />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
