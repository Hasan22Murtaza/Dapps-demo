import React from 'react';
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <div className="relative min-h-screen  overflow-hidden">
      <div className="relative flex items-end justify-center mt-32 px-6 py-8">
        <div className="max-w-4xl text-center">
          <h1 className="text-5xl lg:text-7xl font-bold text-secondary mb-8 leading-tight">
            Create your token in{' '}
            <span className="text-primary">minutes</span>
            {' '}– no code, no hassle
          </h1>
          <p className="text-xl lg:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Deploy on Keeta, Solana, Base, BSC, or Ethereum with chain-native options
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button variant="secondary"> 
              Management Console
            </Button>
            <Button
            variant="default"
            >
              Connect Keeta Wallet
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;