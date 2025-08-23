"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, ExternalLink, X, MessageCircle, FileText, TrendingUp, TrendingDown, MoreVertical, ChevronRightIcon } from "lucide-react";
import { toast } from "sonner";
import Crypto from "@/assets/crypto.png";
import Image, { StaticImageData } from "next/image";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Token {
  id: number;
  name: string;
  symbol: string;
  icon: string;
  chain: string;
  contract: string;
  poolAddress: string;
  creator: string;
  supply: string;
  price: string;
  change24h: number;
  explorer: string;
  age: string;
  mcap: {
    change: string;
    value: string;
  };
  volume24h: {
    change: string;
    value: string;
  };
  transactions: string;
  description: string;
  image: StaticImageData;
  website: string;
  socials: string[];
  whitepaper: string;
  listingOn: string;
}

const MyToken = () => {
  const [hasTokens] = useState(true);
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);

  // Sample token data based on the Figma design
  const tokens: Token[] = [
    {
      id: 1,
      name: "FYRE",
      symbol: "FYRE",
      icon: "🔥",
      image: Crypto,
      chain: "Eth",
      contract: "keeta_anp...64675su",
      poolAddress: "keeta_anp...64675su",
      creator: "keeta_anp...64675su",
      supply: "1,000,000,000",
      price: "$0.00134",
      change24h: 53.1,
      explorer: "View on Explorer",
      age: "5m",
      mcap: {
        change: "+53.7%",
        value: "$45,000"
      },
      volume24h: {
        change: "+53.3%",
        value: "$5.5K"
      },
      transactions: "1,000",
      description: 'From the viral "CHICKAWAGGA!" chant that shook TikTok, comes $WAGGA—the internet\'s loudest memecoin. Pure chaos, non-stop memes, and moonshot energy. Chick it, don\'t miss it.',
      website: "Website",
      socials: ["X", "Discord", "Medium"],
      whitepaper: "Whitepaper",
      listingOn: "Hypervent.fi"
    },
    {
      id: 2,
      name: "FYRE",
      symbol: "FYRE",
      icon: "🔥",
      image: Crypto,
      chain: "Eth",
      contract: "keeta_anp...64675su",
      poolAddress: "keeta_anp...64675su",
      creator: "keeta_anp...64675su",
      supply: "1,000,000,000",
      price: "$0.32",
      change24h: 9.12,
      explorer: "View on Explorer",
      age: "3m",
      mcap: {
        change: "+9.1%",
        value: "$32,000"
      },
      volume24h: {
        change: "+9.1%",
        value: "$3.2K"
      },
      transactions: "500",
      description: 'A revolutionary token built for the future of decentralized finance.',
      website: "Website",
      socials: ["X", "Discord"],
      whitepaper: "Whitepaper",
      listingOn: "Hypervent.fi"
    },
    {
      id: 3,
      name: "FYRE",
      symbol: "FYRE",
      icon: "🔥",
      image: Crypto,
      chain: "Eth",
      contract: "keeta_anp...64675su",
      poolAddress: "keeta_anp...64675su",
      creator: "keeta_anp...64675su",
      supply: "1,000,000,000",
      price: "$0.25",
      change24h: 11.76,
      explorer: "View on Explorer",
      age: "2m",
      mcap: {
        change: "+11.8%",
        value: "$25,000"
      },
      volume24h: {
        change: "+11.8%",
        value: "$2.5K"
      },
      transactions: "750",
      description: 'Innovative tokenomics with sustainable growth mechanisms.',
      website: "Website",
      socials: ["X", "Telegram"],
      whitepaper: "Whitepaper",
      listingOn: "Hypervent.fi"
    },
    {
      id: 4,
      name: "FYRE",
      symbol: "FYRE",
      icon: "🔥",
      image: Crypto,
      chain: "Eth",
      contract: "keeta_anp...64675su",
      poolAddress: "keeta_anp...64675su",
      creator: "keeta_anp...64675su",
      supply: "1,000,000,000",
      price: "$0.25",
      change24h: 8.88,
      explorer: "View on Explorer",
      age: "1m",
      mcap: {
        change: "+8.9%",
        value: "$25,000"
      },
      volume24h: {
        change: "+8.9%",
        value: "$2.5K"
      },
      transactions: "300",
      description: 'Community-driven token with innovative features.',
      website: "Website",
      socials: ["X", "Discord", "Telegram"],
      whitepaper: "Whitepaper",
      listingOn: "Hypervent.fi"
    },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const handleRowClick = (token: Token) => {
    setSelectedToken(token);
  };

  const handleBackToTable = () => {
    setSelectedToken(null);
  };

  if (!hasTokens) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex lg:flex-row flex-col items-center justify-between">
          <div className="text-gray-700 lg:px-8 max-w-7xl mx-auto text-base font-medium flex items-center gap-2">
            <div className="text-gray-700 lg:px-8 max-w-7xl mx-auto text-base font-medium flex items-center gap-2">
              Dashboard
              <ChevronRightIcon className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Tokens</h1>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="bg-[#20232C] text-white hover:bg-[#20232C]"
            >
              Create Liquidity Pool
            </Button>
            <Button className="bg-[#FA886D] hover:bg-[#FA886D]">
              Create New Token
            </Button>
          </div>
        </div>

        {/* No Tokens State */}
        <div className="flex flex-col items-center justify-center py-20">
          <div className="relative">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-6xl text-orange-500">$</span>
            </div>
            {/* Sparkle icons around the circle */}
            <div className="absolute -top-2 -left-2 w-4 h-4 bg-orange-400 rounded-full opacity-60"></div>
            <div className="absolute -top-4 right-4 w-3 h-3 bg-orange-400 rounded-full opacity-60"></div>
            <div className="absolute -bottom-2 right-2 w-2 h-2 bg-orange-400 rounded-full opacity-60"></div>
            <div className="absolute -bottom-4 left-6 w-3 h-3 bg-orange-400 rounded-full opacity-60"></div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mt-6">No Tokens</h2>
          <p className="text-gray-500 text-lg mt-2">
            You dont own any tokens yet.
          </p>
        </div>
      </div>
    );
  }

  // If a token is selected, show the details view
  if (selectedToken) {
    return (
      <div className="space-y-6">
        {/* Breadcrumbs */}
        <div className="mb-6">

          <nav className="flex" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1">
              <li className="inline-flex items-center">
                <button 
                  onClick={handleBackToTable}
                  className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600"
                >
                  My Tokens
                </button>
              </li>
              <li>
                <div className="flex items-center">
                  <ChevronRightIcon className="w-4 h-4  text-gray-500" />
                  <span className="text-sm font-medium ml-1 text-gray-500">{selectedToken.name} Details</span>
                  <ChevronRightIcon className="w-4 h-4 text-gray-500" />
                </div>
              </li>
            </ol>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Section - Token Overview Card */}
          <div className="lg:col-span-2 bg-white rounded-xl px-4">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                {/* Banner Image */}
                <div className="relative h-48 bg-gradient-to-br from-green-800 via-green-600 to-yellow-400">
                  <div className="absolute inset-0 bg-black/20"></div>
                  {/* Pixelated effect dots */}
                  <Image src={Crypto} alt="token" width={100} height={100} className="object-cover w-full h-full opacity-30"/>
                </div>

                {/* Token Icon Overlapping Banner */}
                <div className="relative -mt-16 ml-6">
                  <div className="w-24 h-24 bg-orange-100 rounded-lg flex items-center justify-center border-2 border-white shadow-lg">
                    <Image src={selectedToken.image} alt="token" width={96} height={96} className="object-fill w-full h-full"/>
                  </div>
                </div>

                {/* Token Information */}
                <div className="px-6 pb-6">
                  <div className="mt-4">
                    <h2 className="text-2xl font-bold text-gray-900">{selectedToken.name} ({selectedToken.symbol})</h2>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-gray-600 font-mono">{selectedToken.contract}</span>
                      <button 
                        className="text-gray-400 hover:text-gray-600"
                        onClick={() => copyToClipboard(selectedToken.contract)}
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-2xl font-bold text-gray-900">{selectedToken.price}</span>
                      <Badge className="bg-green-100 text-green-800 text-sm">
                        +{selectedToken.change24h}%
                      </Badge>
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-4 gap-4 mt-6">
                    <div className="text-center">
                      <div className="text-sm text-gray-600">Age</div>
                      <div className="font-semibold text-gray-900">{selectedToken.age}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-600">Mcap</div>
                      <div className="font-semibold text-green-600">{selectedToken.mcap.change}</div>
                      <div className="text-sm text-gray-900">{selectedToken.mcap.value}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-600">24h vol</div>
                      <div className="font-semibold text-green-600">{selectedToken.volume24h.change}</div>
                      <div className="text-sm text-gray-900">{selectedToken.volume24h.value}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-600">txns</div>
                      <div className="font-semibold text-gray-900">{selectedToken.transactions}</div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mt-6">
                    <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {selectedToken.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Section - Token Details Panel */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Website</span>
                    <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
                      {selectedToken.website}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Socials</span>
                    <div className="flex gap-2">
                      {selectedToken.socials.map((social: string, index: number) => (
                        <div key={index} className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                          {social === 'X' && <X className="w-3 h-3 text-gray-600" />}
                          {social === 'Discord' && <MessageCircle className="w-3 h-3 text-gray-600" />}
                          {social === 'Medium' && <FileText className="w-3 h-3 text-gray-600" />}
                          {social === 'Telegram' && <MessageCircle className="w-3 h-3 text-gray-600" />}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Whitepaper</span>
                    <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
                      {selectedToken.whitepaper}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Token Address</span>
                    <div className="flex items-center gap-1">
                      <span className="text-gray-700 font-mono text-sm">{selectedToken.contract}</span>
                      <button 
                        className="text-gray-400 hover:text-gray-600"
                        onClick={() => copyToClipboard(selectedToken.contract)}
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Pool Address</span>
                    <div className="flex items-center gap-1">
                      <span className="text-gray-700 font-mono text-sm">{selectedToken.poolAddress}</span>
                      <button 
                        className="text-gray-400 hover:text-gray-600"
                        onClick={() => copyToClipboard(selectedToken.poolAddress)}
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Creator</span>
                    <div className="flex items-center gap-1">
                      <span className="text-gray-700 font-mono text-sm">{selectedToken.creator}</span>
                      <button 
                        className="text-gray-400 hover:text-gray-600"
                        onClick={() => copyToClipboard(selectedToken.creator)}
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Name</span>
                    <span className="text-gray-900 font-medium">{selectedToken.name}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Symbol</span>
                    <span className="text-gray-900 font-medium">{selectedToken.symbol}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Supply</span>
                    <span className="text-gray-900 font-medium">{selectedToken.supply}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Listing on</span>
                    <a href="#" className="text-orange-600 hover:text-orange-800 text-sm font-medium">
                      {selectedToken.listingOn}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-full">
      {/* Header */}
      <div className="text-gray-700 lg:px-6 max-w-7xl mx-auto text-base font-medium flex items-center gap-2">
          Dashboard
          <ChevronRightIcon className="w-4 h-4" />
        </div>
      <div className="flex lg:flex-row flex-col lg:items-center lg:px-6 lg:justify-between justify-start gap-4">
        <div>
          <h1 className="lg:text-3xl text-2xl font-bold text-gray-900">My Tokens</h1>
        </div>
        <div className="flex gap-3">
          <Button
            className="bg-[#20232C] lg:px-4 px-2 text-sm  text-white hover:bg-[#20232C]"
          >
            Create Liquidity Pool
          </Button>
          <Button className="bg-[#FA886D] lg:px-4 px-2 text-sm hover:bg-[#FA886D]">
            Create New Token
          </Button>
        </div>
      </div>

      {/* Tokens Table */}
      <div className="h-[calc(100vh-60px)] bg-white rounded-xl">
        <Card className="m-4 border-none">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-b">
                  <TableHead className="w-12 text-gray-700 font-medium">
                    #
                  </TableHead>
                  <TableHead className="text-gray-700 font-medium">
                    Tokens
                  </TableHead>
                  <TableHead className="text-gray-700 font-medium">
                    Chain
                  </TableHead>
                  <TableHead className="text-gray-700 font-medium">
                    Contract
                  </TableHead>
                  <TableHead className="text-gray-700 font-medium">
                    Supply
                  </TableHead>
                  <TableHead className="text-gray-700 font-medium">
                    Price
                  </TableHead>
                  <TableHead className="text-gray-700 font-medium">
                    24h Change
                  </TableHead>
                  <TableHead className="text-gray-700 font-medium">
                    Chain
                  </TableHead>
                  <TableHead className="text-gray-700 font-medium">
                    Action
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tokens.map((token, index) => (
                  <TableRow
                    key={token.id}
                    className={`border-b hover:bg-gray-50 cursor-pointer transition-colors ${
                      index === tokens.length - 1 ? 'border-b-2' : ''
                    }`}
                    onClick={() => handleRowClick(token)}
                  >
                    <TableCell className="font-medium text-gray-700">
                      {index + 1}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center">
                          <Image src={token.image} alt="token" width={24} height={24} className="object-fill"/>
                        </div>
                        <span className="font-medium text-gray-700">
                          {token.name} {token.symbol}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-700">
                      {token.chain}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center bg-gray-50 p-1 rounded-2xl justify-center gap-2">
                        <span className="text-gray-700  font-mono text-sm">
                          {token.contract}
                        </span>
                        <button className="text-gray-400 hover:text-gray-600">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-700">
                      {token.supply}
                    </TableCell>
                    <TableCell className="font-medium text-gray-700">
                      {token.price}
                    </TableCell>
                    <TableCell>
                      <div
                        className={`flex items-center gap-1 ${
                          token.change24h >= 0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {token.change24h >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        <span className="font-medium">
                          {token.change24h >= 0 ? "▲" : "▼"}{" "}
                          {Math.abs(token.change24h)}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1 underline text-[#FA886D]">
                        {token.explorer}
                      </span>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <span className="sr-only">Open menu</span>
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-white border-none rounded-sm shadow-sm">
                          <DropdownMenuItem>
                            View pool address
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            Edit Token
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MyToken;
