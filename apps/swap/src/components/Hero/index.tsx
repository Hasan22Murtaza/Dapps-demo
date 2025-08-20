"use client";
import HeroModal from "./heroModal";

const HeroSection = () => {

  return (
    <div className="relative lg:min-h-screen min-h-fit overflow-hidden">
      <div className="relative flex items-end justify-center lg:mt-24 mt-12 lg:px-6 px-2 py-8">
        <div className="text-center">
          <h1 className="text-2xl lg:text-7xl font-bold text-[#FF886D] lg:mb-2 mb-1 leading-tight">
            Hyper-fast
          </h1>
          <h1 className="text-xl lg:text-7xl font-bold text-black lg:mb-2 mb-1 leading-tight">
            chain-native swaps
          </h1>
          <p className="text-sm lg:text-2xl text-gray-600 lg:mb-12 mb-4 mx-auto">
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
