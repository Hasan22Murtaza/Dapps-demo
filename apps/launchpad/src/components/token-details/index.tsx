"use client";

import { useState } from "react";
import { Copy, Globe, FileText, MessageCircle, DiscIcon, X, MoveDown, MoveUp, ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import Link from "next/link";
import { dummyTokens } from "@/components/launchpad/data";
import hvn from "@/assets/image2.png";

interface TokenDetailsProps {
  tokenId: string;
}

const TokenDetails = ({ tokenId }: TokenDetailsProps) => {
  const [amount, setAmount] = useState("0.0");
  const [points] = useState(300);

  // Find token by ID (in real app, this would be from API/database)
  const token = dummyTokens.find(t => t.id === tokenId) || dummyTokens[0];

  const bondingCurveProgress = token.progress.percentage;
  const totalSupply = `1,000,000 ${token.ticker}`;
  const marketCap = token.marketCap.amount;
  const vol24h = token.volume24h.amount;
  const age = token.createdTime;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  return (
    <div className="max-w-7xl text-gray-600 mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Link href="/launchpad" className="p-2 cursor-pointer hover:bg-gray-100 rounded-md transition-colors">
          <h1 className="text-base  text-gray-800">Launch Pad</h1>
        </Link>
        <h1 className="text-base text-gray-800">&nbsp; &gt; &nbsp; Token Details &nbsp; &gt;</h1>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Token Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs */}
          {/* <div className="flex gap-4 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "text-orange-600 border-b-2 border-orange-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div> */}

          {/* Token Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex flex-col lg:flex-row items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-lg overflow-hidden">
                <Image
                  src={token.image}
                  alt={token.name}
                  width={64}
                  height={64}
                  className="rounded-lg w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 w-full">
                <div className="flex flex-col lg:flex-row lg:items-center gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-bold text-black">{token.name}</h2>
                    <span className="text-lg text-gray-600">({token.ticker})</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-600 mb-4">
                  <span className="text-gray-400 break-all">{token.address}</span>
                  <button 
                    onClick={() => copyToClipboard(token.address)}
                    className="p-1 hover:bg-gray-100 rounded w-fit"
                  >
                    <Copy className="h-4 w-4 text-gray-400" />
                  </button>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="border-1 rounded-md bg-gray-50 text-black border-gray-200 p-2">
                    <div className="text-gray-600 font-500 text-xs">Age</div>
                    <div className="font-semibold">{age}</div>
                  </div>
                  <div className="border-1 rounded-md bg-gray-50 text-black border-gray-200 p-2">
                    <div className="flex gap-2">
                      <div className="text-gray-600 font-500 text-xs">Mcap</div>
                      <div className="font-semibold text-green-600">+{token.marketCap.change}%</div>
                    </div>
                    <div className="font-semibold">{marketCap}</div>
                  </div>
                  <div className="border-1 rounded-md bg-gray-50 text-black border-gray-200 p-2">
                    <div className="flex gap-2">
                      <div className="text-gray-600 font-500 text-xs">24h vol</div>
                      <div className="font-semibold text-green-600">+{token.volume24h.change}%</div>
                    </div>
                    <div className="font-semibold">{vol24h}</div>
                  </div>
                  <div className="border-1 rounded-md bg-gray-50 text-black border-gray-200 p-2">
                    <div className="text-gray-600 font-500 text-xs">txns</div>
                    <div className="font-semibold">{token.transactions}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-4 lg:mb-6">
              <h3 className="text-lg text-gray-800 font-semibold mb-2">Description</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                From the viral &ldquo;CHICKAWAGGA!&rdquo; chant that shook TikTok, comes $WAGGA—the internet&apos;s loudest 
                memecoin. Pure chaos, non-stop memes, and moonshot energy. Chick it, don&apos;t miss it.
              </p>
            </div>

            {/* Project Details */}
            <div className="space-y-4">
              <h3 className="text-lg text-gray-800 py-2 border-b border-gray-200 font-semibold">Project details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex flex-row justify-between items-center gap-2 py-1">
                  <span className="text-gray-600">Website</span>
                  <div className="flex items-center p-2 border-1 border-gray-200 rounded-md gap-2">
                    <Globe className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-800">Website</span>
                  </div>
                </div>
                <div className="flex flex-row justify-between items-center gap-2 py-1">
                  <span className="text-gray-600">Socials</span>
                  <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-black" />
                  <MessageCircle className="h-4 w-4 text-black" />
                  <DiscIcon className="h-4 w-4 text-black" />
                  </div>
                </div>
                <div className="flex flex-row justify-between items-center gap-2 py-1">
                  <span className="text-gray-600">Whitepaper</span>
                  <div className="flex items-center p-2 border-1 border-gray-200 rounded-md gap-2">
                    <FileText className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-800">Whitepaper</span>
                  </div>
                </div>
                <div className="flex flex-row justify-between items-center gap-2 py-1">
                  <span className="text-gray-600">Token Address</span>
                  <div className="flex bg-gray-100 rounded-md px-2 py-1 items-center gap-2 max-w-full overflow-hidden">
                    <span className="text-gray-800 truncate">{token.address.slice(0, 10)}</span>
                    <button onClick={() => copyToClipboard(token.address)}>
                      <Copy className="h-4 w-4 text-gray-400 flex-shrink-0" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-row justify-between items-center gap-2 py-1">
                  <span className="text-gray-600">Creator</span>
                  <div className="flex bg-gray-100 rounded-md px-2 py-1 items-center gap-2 max-w-full overflow-hidden">
                    <span className="text-gray-800 truncate">{token.address}</span>
                    
                  </div>
                </div>
                <div className="flex flex-row justify-between items-center gap-2 py-1">
                  <span className="text-gray-600">Name</span>
                  <span className="text-gray-800">{token.name}</span>
                </div>
                <div className="flex flex-row justify-between items-center gap-2 py-1">
                  <span className="text-gray-600">Symbol</span>
                  <span className="text-gray-800">{token.ticker}</span>
                </div>
                <div className="flex flex-row justify-between items-center gap-2 py-1">
                  <span className="text-gray-600">Supply</span>
                  <span className="text-gray-800">{totalSupply}</span>
                </div>
                <div className="flex flex-row justify-between items-center gap-2 py-2">
                  <span className="text-gray-600">Listing on</span>
                  <span className="text-orange-500">Hypervent.fi</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Trading */}
        <div className="space-y-4 lg:space-y-6">
          {/* Bonding Curve Progress */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 lg:p-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4">
              <h3 className="text-lg text-black font-semibold">Bonding Curve Progress</h3>
              <span className="text-orange-600 font-semibold">{bondingCurveProgress}%</span>
            </div>
            
            <div className="mb-2">
              <span className="text-black font-semibold">{token.progress.amount}</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div
                className="bg-orange-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${bondingCurveProgress}%` }}
              ></div>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              When the market cap hits $16.7K, All liquidity from the 
              bonding curve will be deposited into hypervent.fi and 
              burned.
            </p>
            
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4 text-sm text-gray-600 mb-6">
              <div className="text-center sm:text-left">
                <div>In bonding Curve</div>
                <div>200 KTA</div>
              </div>
              <div className="text-center sm:text-right">
                <div>remains to graduate</div>
                <div>50,000 KTA</div>
              </div>
            </div>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-4 lg:p-6">
            {/* Trading Interface */}
            <div className="space-y-4">
              <div className="flex border-b">
                <Button
                  className="flex-1 bg-green-300 text-green-800 font-semibold rounded-none text-sm lg:text-base"
                >
                  <MoveUp className="h-4 w-4 text-green-800 mr-1 lg:mr-2" />
                  Buy
                </Button>
                <Button
                  className="flex-1 bg-white border-gray-300 text-gray-400 font-semibold rounded-none text-sm lg:text-base"
                >
                  <MoveDown className="h-4 w-4 text-gray-400 mr-1 lg:mr-2" />
                  Sell
                </Button>
              </div>

              <div className="space-y-2 bg-gray-50 p-3 lg:p-4 rounded-lg">
                <label htmlFor="amount-input" className="text-sm text-gray-600">Amount</label>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <Input
                    id="amount-input"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="border-none outline-none text-black bg-transparent flex-1 text-lg"
                    placeholder="0.0"
                  />
                  <div className="flex gap-1 items-center justify-center sm:justify-end">
                    <div className="w-6 h-6 rounded-full bg-[#FCC8BC] flex items-center justify-center">
                      <Image src={hvn} alt="HVN" width={18} height={18} className="rounded-full" />
                    </div>
                    <span className="text-gray-600 text-base font-semibold">HVN</span>
                    <ArrowLeftRight className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
                <div className="text-xs flex justify-between text-gray-500">
                  <span>$0.00</span>
                  <span>Bal - 0</span>
                </div>
              </div>

              {/* Percentage Buttons */}
              <div className="flex flex-wrap gap-1 lg:gap-2 text-xs justify-center sm:justify-end">
                {["10%", "25%", "50%", "75%", "Max"].map((percentage) => (
                  <button
                    key={percentage}
                    className="px-2 lg:px-3 py-1 border border-gray-300 rounded-full text-gray-600 hover:bg-gray-50 text-xs"
                  >
                    {percentage}
                  </button>
                ))}
              </div>

              <div className="text-sm">
                <div className="flex flex-row bg-[#FEF3F0] p-2 lg:p-3 rounded-full justify-between gap-1">
                  <span className="text-gray-800 font-semibold text-center sm:text-left">
                    HVN Points <span className="font-normal text-gray-500">(Receivable)</span>
                  </span>
                  <span className="font-medium text-black text-center sm:text-right">{points} Points</span>
                </div>
              </div>

              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 lg:py-4 text-base lg:text-lg font-semibold">
                Buy {token.name}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenDetails;
