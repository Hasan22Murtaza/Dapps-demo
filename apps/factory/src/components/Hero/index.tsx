import React from "react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <div className="relative min-h-screen  overflow-hidden">
      <div className="relative flex items-end justify-center mt-32 lg:px-6 px-2 py-8">
        <div className="max-w-4xl text-center">
          <h1 className="text-3xl lg:text-6xl font-bold text-secondary mb-8 leading-tight">
            Create your token in <span className="text-primary">minutes</span> –
            no code, no hassle
          </h1>
          <p className="text-base px-1 lg:px-0 lg:text-xl text-gray-600 lg:mb-12 mb-8 max-w-3xl mx-auto">
            Deploy on Keeta, Solana, Base, BSC, or <br /> Ethereum with chain-native
            options
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button variant="secondary" className="w-full lg:w-auto">
              Management Console
            </Button>
            <Button variant="default" className="w-full lg:w-auto">Connect Keeta Wallet</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
