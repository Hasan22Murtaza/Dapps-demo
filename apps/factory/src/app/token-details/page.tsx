"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Copy } from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { useRouter } from "next/navigation";
import TokenImg from "../../assets/image.png"

// This would typically come from the URL params or state management
const tokenData = {
  name: "Chickawagga",
  symbol: "CHK",
  supply: "1000000",
  image: "/api/placeholder/100/100", // Placeholder for token image
  ownerAddress: "0x0000000000000000000000000000000000000000",
  tokenAddress: "keeta_amp...G4675au",
  decimal: "18",
  network: "Keeta",
  hvnPoints: "300 Pts"
};

export default function TokenDetailsPage() {
  const router = useRouter();
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>
      
      <div className="p-4 lg:p-6 pt-16 lg:pt-20">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center text-sm text-gray-600 mb-4 lg:mb-6">
            <button onClick={() => router.push("/token-factory")} className="text-gray-600 cursor-pointer hover:text-gray-900">Token Factory</button>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Token Details</span>
          </div>

          {/* Page Title */}
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6 lg:mb-8">Token Factory</h1>

          {/* Token Information Card */}
          <Card className="bg-white border border-gray-200">
            <CardContent className="p-4 lg:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-6 lg:mb-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center overflow-hidden mx-auto sm:mx-0">
                  <Image 
                    src={TokenImg} 
                    alt={tokenData.name}
                    width={80}
                    height={80}
                    className="object-cover"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <h2 className="text-xl lg:text-2xl font-bold text-gray-900">
                    {tokenData.name} ({tokenData.symbol})
                  </h2>
                  <p className="text-gray-600">{tokenData.supply} {tokenData.symbol}</p>
                </div>
              </div>

              {/* Token Information Grid */}
              <div className="space-y-2 lg:space-y-6">
                <h3 className="text-base lg:text-lg font-semibold text-gray-900 border-b pb-2">Token Information</h3>
                
                <div className="px-3 lg:px-4 py-3 lg:py-2 rounded-md bg-[#f9f7f7] space-y-3 lg:space-y-2">
                  <div className="flex flex-row justify-between items-center space-y-1 sm:space-y-0">
                    <span className="text-gray-600 text-sm lg:text-base">Owner Address:</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-900 font-mono text-xs lg:text-sm break-all">
                        <span className="hidden sm:inline">{tokenData.ownerAddress}</span>
                        <span className="sm:hidden">{tokenData.ownerAddress.slice(0, 8)}...</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-row justify-between items-center space-y-1 sm:space-y-0">
                    <span className="text-gray-600 text-sm lg:text-base">Token Address:</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-900 font-mono text-xs lg:text-sm">
                        <span className="hidden sm:inline">{tokenData.tokenAddress}</span>
                        <span className="sm:hidden">{tokenData.tokenAddress.slice(0, 8)}...</span>
                      </span>
                      <button 
                        onClick={() => copyToClipboard(tokenData.tokenAddress)}
                        className="text-gray-400 hover:text-gray-600 cursor-pointer flex-shrink-0"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-row justify-between items-center space-y-1 sm:space-y-0">
                    <span className="text-gray-600 text-sm lg:text-base">Decimal:</span>
                    <span className="text-gray-900 text-sm lg:text-base">{tokenData.decimal}</span>
                  </div>

                  <div className="flex flex-row justify-between items-center space-y-1 sm:space-y-0">
                    <span className="text-gray-600 text-sm lg:text-base">Network:</span>
                    <span className="text-gray-900 text-sm lg:text-base">{tokenData.network}</span>
                  </div>

                  <div className="flex flex-row justify-between items-center space-y-1 sm:space-y-0">
                    <span className="text-gray-600 text-sm lg:text-base">Token Supply:</span>
                    <span className="text-gray-900 text-sm lg:text-base">{tokenData.supply}</span>
                  </div>

                  <div className="flex flex-row justify-between items-center space-y-1 sm:space-y-0">
                    <span className="text-gray-600 text-sm lg:text-base">HVN Points Received:</span>
                    <span className="text-gray-900 text-sm lg:text-base">{tokenData.hvnPoints}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4 lg:pt-6">
                  <Button 
                    variant="outline" 
                    className="w-full sm:flex-1 bg-white text-gray-900 border-gray-300 py-2 lg:py-3"
                  >
                    View on Explorer
                  </Button>
                  <Button 
                    className="w-full sm:flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 lg:py-3"
                  >
                    Manage Token
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
