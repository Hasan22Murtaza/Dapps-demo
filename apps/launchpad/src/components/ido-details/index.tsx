"use client";

import { CheckCircle, Copy, Globe, Twitter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { idoProjects } from "@/components/launchpad/data";

interface IDODetailsProps {
  idoId: string;
}

const IDODetails = ({ idoId }: IDODetailsProps) => {
  // Find IDO project by ID (in real app, this would be from API/database)
  const project = idoProjects.find(p => p.id === idoId) || idoProjects[0];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  return (
    <div className="max-w-7xl text-gray-600 mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Link href="/launchpad" className="cursor-pointer hover:underline">
          <span className="text-sm text-gray-600">Launchpad</span>
        </Link>
        <span className="text-sm text-gray-600 mx-2">&gt;</span>
        <span className="text-sm text-gray-600">Token Details</span>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Project Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-lg overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  width={64}
                  height={64}
                  className="rounded-lg w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col lg:flex-row lg:justify-between gap-4 lg:items-center w-full">
                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold text-black">Hypervent</h2>
                  <span className="text-lg text-gray-600">(HVT)</span>
                  </div>
                  <div className="flex items-center gap-2">
                  <span className="px-2 flex gap-2 items-center py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-md">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                     Upcoming</span>
                  <span className="px-2 flex gap-2 items-center py-1 border border-gray-300 text-green-600 text-xs font-medium rounded-md"><CheckCircle className="w-3 h-3"/> <span className="font-600 text-gray-600">Verified</span></span>
                  </div>
                </div>
                <div className="mb-4 lg:mb-0 ml-[-60px] lg:ml-0 lg:text-right">
                  <div className="text-sm text-gray-600 lg:mb-1">Token Price</div>
                  <div className="text-xl font-bold text-black">$0.00134</div>
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="mb-2 lg:mb-4">
              <h3 className="text-lg font-semibold lg:mb-2 mb-1">About</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                From the viral &ldquo;CHICKAWAGGA!&rdquo; chant that shook TikTok, comes $WAGGA—the internet&apos;s loudest memecoin. Pure chaos, non-stop memes, and moonshot energy. Chick it, don&apos;t miss it.
              </p>
            </div>

            {/* Project Info */}
            <div className="space-y-4 lg:mb-4">
              <h3 className="text-lg font-semibold border-b border-gray-200 pb-2 mb-2">Project Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Website</span>
                  <div className="flex items-center border-2 border-gray-200 gap-2 px-3 py-1 rounded-md">
                    <Globe className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-800">Website</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Socials</span>
                  <div className="flex items-center gap-2">
                    <Twitter className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-400">•</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Token Address</span>
                  <span className="text-gray-800">TBD</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Creator</span>
                  <div className="flex items-center bg-gray-100 py-1 px-2 rounded-md gap-2">
                    <span className="text-gray-800">keeta_anp...64675au</span>
                    <button 
                      onClick={() => copyToClipboard("keeta_anp...64675au")}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <Copy className="h-4 w-4 text-gray-400" />
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Name</span>
                  <span className="text-gray-800">Hypervent</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Symbol</span>
                  <span className="text-gray-800">HVT</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Supply</span>
                  <span className="text-gray-800">1,000,000 HVT</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Token Sale Amount</span>
                  <span className="text-gray-800">1,000,000 HVT</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Price per token</span>
                  <span className="text-gray-800">$0.00134 USDT per HVT</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Soft Cap</span>
                  <span className="text-gray-800">100,000 USDT</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Hard Cap</span>
                  <span className="text-gray-800">100,000 USDT</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Listing on</span>
                  <span className="text-orange-500">Hypervent.fi</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Sale Info */}
        <div className="space-y-6">
          {/* Sale Information */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex flex-col mb-2">
              <h3 className="text-lg text-gray-400 font-semibold">Soft</h3>
              <div className="text-xl font-semibold text-black">100,000 USDT</div>
            </div>
            
            <div className="mb-1 flex justify-between items-center">
              
              <div className="text-sm text-gray-600">0 / 100,000 USDT</div>
              <div className="text-sm text-gray-600">0%</div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
              <div className="bg-[#FA886D] h-2 rounded-full transition-all duration-300" style={{ width: "0%" }}></div>
            </div>
            
            <div className="space-x-2 mb-3 border-b border-gray-200 pb-3 flex justify-between items-center text-sm">
              <div className="flex flex-col items-center gap-1">
                <span className="text-gray-600 text-sm">Raised (USDT)</span>
                <span className="font-medium">$0</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-gray-600 text-sm">Total Allocation</span>
                <span className="font-medium">500,000 HVT</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-gray-600 text-sm">Participants</span>
                <span className="font-medium">0</span>
              </div>
            </div>

              <div className="flex justify-between mb-3 items-center">
                <span className="text-gray-600 text-sm">Duration</span>
                <span className="font-semibold">7 days</span>
              </div>
            {/* IDO Timeline */}
            <div className="mb-4">
              <div className="grid grid-cols-6 items-center gap-2">
              <div className="text-sm text-gray-600 mb-2 col-span-2">IDO STARTS IN</div>
                <div className="bg-gray-100 rounded-md p-2 text-center">
                  <div className="text-sm font-bold text-black">2</div>
                  <div className="text-xs text-gray-500">Days</div>
                </div>
                <div className="bg-gray-100 rounded-md p-2 text-center">
                  <div className="text-sm font-bold text-black">12</div>
                  <div className="text-xs text-gray-500">Hours</div>
                </div>
                <div className="bg-gray-100 rounded-md p-2 text-center">
                  <div className="text-sm font-bold text-black">35</div>
                  <div className="text-xs text-gray-500">Min</div>
                </div>
                <div className="bg-gray-100 rounded-md p-2 text-center">
                  <div className="text-sm font-bold text-black">10</div>
                  <div className="text-xs text-gray-500">Secs</div>
                </div>
              </div>
            </div>
          </div>

            {/* Status and Additional Info */}
            <div className="space-y-2 bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">Status</span>
                <span className="px-2 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-md">• Upcoming</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">Network</span>
                <span className="font-medium">Keeta</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">Accepted Currency</span>
                <span className="font-medium">USDT</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">Start Date</span>
                <span className="font-medium">12:00, 15th Aug 2025</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">End Date</span>
                <span className="font-medium">23:59, 22nd Aug 2025</span>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default IDODetails;
