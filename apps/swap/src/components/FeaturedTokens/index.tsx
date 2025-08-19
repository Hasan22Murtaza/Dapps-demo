import React from "react";

const FeaturedTokens = () => {
  return (
    <div className="h-full bg-white overflow-hidden">
      <div className="flex flex-col items-start justify-center px-12 py-8">
        <h1 className="text-3xl lg:text-5xl font-bold text-black mb-1 leading-tight text-left">
          Featured Tokens
        </h1>
        <p className="text-base lg:text-xl text-gray-600 mb-8 text-left">
          Trending on Hypervent this week
        </p>
      </div>
    </div>
  );
};

export default FeaturedTokens;
