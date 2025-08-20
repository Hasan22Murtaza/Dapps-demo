import React from "react";
import TokensCarousel from "./curosal";

const FeaturedTokens = () => {
  return (
    <div className="h-full bg-white overflow-hidden lg:px-12 px-2 py-8">
      <div className="flex flex-col items-start justify-center lg:px-12 px-0">
        <h1 className="text-3xl lg:text-5xl font-bold text-black mb-1 leading-tight text-left">
          Featured Tokens
        </h1>
        <p className="text-sm lg:text-xl text-gray-600 lg:mb-8 mb-4 text-left lg:mr-12">
          Trending on Hypervent this week
        </p>
      </div>
        <TokensCarousel />
    </div>
  );
};

export default FeaturedTokens;
