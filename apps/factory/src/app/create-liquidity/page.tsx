"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import TokenImg from "../../assets/image.png";
import { Navbar } from "@/components/Navbar";


const tokenData = {
  name: "Chickawagga",
  symbol: "CHK",
  supply: "1000000",
  image: TokenImg,
  address: "0x4F1a30EA3dD6C8525bd03983a6D52C78dC768476"
};

const dexPlatforms = [
  { value: "hypervent", label: "Hypervent (keeta483..)", icon: "🧠" }
];

const networks = [
  { value: "keeta", label: "Keeta (KTA)", icon: "🧠" }
];

export default function CreateLiquidityPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    dexPlatform: "hypervent",
    network: "keeta",
    tokenAddress: tokenData.address,
    chkAmount: "1000000",
    ktaAmount: "1000000"
  });


  const handleCreateLiquidity = () => {
    // Handle liquidity pool creation
    console.log("Creating liquidity pool:", formData);
    
    // Show success toast
    toast.success("Liquidity Pool Created Successfully", {
      description: `You've successfully created a liquidity pool for ${tokenData.symbol}/KTA`,
    });
    
    // Navigate to liquidity pool success page
    router.push('/liquidity-pool');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-4 lg:p-6 pt-8 lg:pt-10">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center text-sm text-gray-600 mb-2 lg:mb-4">
            <button onClick={() => router.push("/token-factory")} className="text-gray-600 cursor-pointer hover:text-gray-900">Token Factory</button>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Create liquidity pool</span>
          </div>

          {/* Page Title */}
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 lg:mb-4">Create Liquidity Pool</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Set up your pool */}
              <Card className="bg-white border border-gray-200">
                <CardContent className="p-6">
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">Set up your pool</h2>
                    <p className="text-gray-600">Choose your pair, set the amounts, and launch your pool.</p>
                  </div>

                  <div className="space-y-6">
                    {/* DEX Platform */}
                    <div>
                      <label className="block text-sm font-medium  mb-2">
                        <span className="font-semibold text-base text-gray-800">DEX Platform</span>
                        <span className="text-gray-500"> (Select DEX where the pool was created)</span>
                      </label>
                      <Select value={formData.dexPlatform} onValueChange={(value) => setFormData({...formData, dexPlatform: value})}>
                        <SelectTrigger className="w-full bg-white text-black border-gray-300 hover:border-gray-400 focus:border-blue-500">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white border border-gray-300 shadow-lg">
                          {dexPlatforms.map((platform) => (
                            <SelectItem key={platform.value} value={platform.value} className="text-black hover:bg-gray-100 focus:bg-gray-100">
                              <span className="mr-2">{platform.icon}</span>
                              {platform.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Network Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Network Selection
                      </label>
                      <Select value={formData.network} onValueChange={(value) => setFormData({...formData, network: value})}>
                        <SelectTrigger className="w-full bg-white text-black border-gray-300 hover:border-gray-400 focus:border-blue-500">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white border border-gray-300 shadow-lg">
                          {networks.map((network) => (
                            <SelectItem key={network.value} value={network.value} className="text-black hover:bg-gray-100 focus:bg-gray-100">
                              <span className="mr-2">{network.icon}</span>
                              {network.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Token Address */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Token Address <span className="text-red-500">*</span>
                      </label>
                      <Input
                        value={formData.tokenAddress}
                        onChange={(e) => setFormData({...formData, tokenAddress: e.target.value})}
                        className="w-full bg-white text-black border-gray-300 hover:border-gray-400 focus:border-blue-500"
                        placeholder="Enter token address"
                      />
                    </div>

                    {/* Deposit Tokens */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Deposit Tokens <span className="text-red-500">*</span>
                      </label>
                                             <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          <div className="relative">
                            <Input
                              value={formData.chkAmount}
                              onChange={(e) => setFormData({...formData, chkAmount: e.target.value})}
                              className="w-full bg-white text-black border-gray-300 hover:border-gray-400 focus:border-blue-500 pr-16"
                              placeholder="0"
                            />
                            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">CHK</span>
                          </div>
                          
                          <div className="relative">
                            <Input
                              value={formData.ktaAmount}
                              onChange={(e) => setFormData({...formData, ktaAmount: e.target.value})}
                              className="w-full bg-white text-black border-gray-300 hover:border-gray-400 focus:border-blue-500 pr-16"
                              placeholder="0"
                            />
                            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">KTA</span>
                          </div>
                        </div>
                      <p className="text-xs mt-2 text-gray-500 ">Specify the token amounts for your liquidity contribution.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pool Information */}
              <Card className="bg-white border border-gray-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Pool Information</h3>
                  
                  <div className="">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Address:</span>
                      <span className="text-gray-900 font-mono text-sm">0x000...0000</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Deposited CHK:</span>
                      <span className="text-gray-900">- CHK</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Deposited KTA:</span>
                      <span className="text-gray-900">- KTA</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Pair:</span>
                      <span className="text-gray-900">CHK/KTA</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Current price:</span>
                      <span className="text-gray-900">7.562641 USDT</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Fees:</span>
                      <span className="text-gray-900">7.562641 USDT</span>
                    </div>
                    
                    <div className="flex mt-4 bg-[#F1EBEB] lg:p-2 p-1 rounded-md justify-between items-center">
                      <span className="text-gray-600 lg:text-base text-sm">HVN Points (Receivable):</span>
                      <span className="text-gray-900 font-medium lg:text-base text-sm">300 Points</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="space-y-4">
                <Button 
                  onClick={handleCreateLiquidity}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 text-lg font-semibold"
                >
                  Create Liquidity
                </Button>
                <p className="text-center bg-gray-200 p-1 rounded-md text-gray-600"><span className="font-semibold">Service fee:</span> 100 KTA</p>
              </div>
            </div>

            {/* Token Preview Sidebar */}
            <div className="lg:col-span-1">
              <Card className="bg-white border border-gray-200">
                <CardContent className="p-6">
                                     <h3 className="text-lg font-semibold text-gray-900 mb-6 text-left">TOKEN PREVIEW</h3>
                  
                                     <div className="text-left space-y-4">
                     <div className="w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center overflow-hidden bg-gray-50 rounded-lg">
                       <Image 
                         src={tokenData.image} 
                         alt={tokenData.name}
                         width={192}
                         height={192}
                         className="w-full h-full object-cover rounded-lg"
                       />
                     </div>
                    
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">
                        {tokenData.name} ({tokenData.symbol})
                      </h4>
                      <p className="text-gray-600">{tokenData.supply} {tokenData.symbol}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
