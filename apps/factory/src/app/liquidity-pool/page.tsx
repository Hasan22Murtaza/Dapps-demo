"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, X, RefreshCw, ChevronDown, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import TokenImg from "../../assets/image.png";
import { Navbar } from "@/components/Navbar";

// Mock data - in real app this would come from props or API
const liquidityData = {
  name: "Chickawagga",
  symbol: "CHK",
  supply: "1000000",
  image: TokenImg,
  poolAddress: "keeta_anptxhswli7k46v4d24gInuidi6amtnohl227vzydwnvl6unicwzno64675su",
  pair: "CHK/KTA",
  currentPrice: "7.562641 USDT",
  fees: "7.562641 USDT",
  hvnPoints: "300 Pts"
};

export default function LiquidityPoolPage() {
  const router = useRouter();
  const [showSuccess, setShowSuccess] = useState(true);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="p-4 lg:p-6 pt-16 lg:pt-20">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center text-sm text-gray-600 mb-4 lg:mb-6">
            <button onClick={() => router.push("/token-factory")} className="text-gray-600 cursor-pointer hover:text-gray-900">Token Factory</button>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Liquidity Pool</span>
          </div>

          {/* Page Title */}
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6 lg:mb-8">Liquidity Pool</h1>

          {/* Liquidity Pool Information Card */}
          <Card className="bg-white border border-gray-200">
            <CardContent className="p-8">
              {/* Token Header */}
              <div className="flex items-start space-x-4 mb-8">
                <div className="w-20 h-20 flex items-center justify-center overflow-hidden flex-shrink-0">
                  <Image 
                    src={liquidityData.image} 
                    alt={liquidityData.name}
                    width={80}
                    height={80}
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {liquidityData.name} ({liquidityData.symbol})
                  </h2>
                  <p className="text-gray-600">{liquidityData.supply} {liquidityData.symbol}</p>
                </div>
              </div>

              {/* Pool Information */}
              <div className="space-y-6 mb-4 bg-[#F1EBEB] lg:p-4 p-2 rounded-md">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Pool Information</h3>
                
                <div className=" gap-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Address:</span>
                    <span className="text-gray-700 font-mono text-sm">{liquidityData.poolAddress}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Deposited CHK:</span>
                    <span className="text-gray-700">- CHK</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Deposited KTA:</span>
                    <span className="text-gray-700">- KTA</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Pair:</span>
                    <span className="text-gray-700">{liquidityData.pair}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Current price:</span>
                    <span className="text-gray-700">{liquidityData.currentPrice}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Fees:</span>
                    <span className="text-gray-700">{liquidityData.fees}</span>
                  </div>
                  
                  <div className="flex justify-between items-center md:col-span-2">
                    <span className="text-gray-600">HVN Points (Receivable):</span>
                    <span className="text-gray-700 font-medium">{liquidityData.hvnPoints}</span>
                  </div>
                </div>
                    </div>

                {/* Pool Address Section */}
                <div className="space-y-4 my-4">
                  <h3 className="text-lg font-semibold text-gray-900">Pool Address</h3>
                  
                  <div className="flex items-center space-x-3 px-3 py-2 bg-gray-50 rounded-lg border">
                    <span className="text-gray-900 font-mono text-sm break-all flex-1">
                      {liquidityData.poolAddress}
                    </span>
                    <button 
                      onClick={() => copyToClipboard(liquidityData.poolAddress)}
                      className="text-gray-400 hover:text-gray-600 cursor-pointer flex-shrink-0"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-6">
                  <Button 
                    variant="outline" 
                    className="flex-1 bg-gray-700 hover:bg-gray-800 text-white border-gray-700 py-3"
                  >
                    Goto Management
                  </Button>
                  <Button 
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3"
                  >
                    Goto Swap Listing
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 bg-white text-gray-900 border-gray-300 hover:bg-gray-50 py-3"
                  >
                    View on Explorer
                  </Button>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
