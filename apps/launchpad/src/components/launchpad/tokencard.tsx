import { CheckCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface TokenCardProps {
  token: {
    id: string;
    name: string;
    ticker: string;
    address: string;
    createdTime: string;
    progress: {
      percentage: number;
      amount: string;
    };
    volume24h: {
      change: number;
      amount: string;
    };
    marketCap: {
      change: number;
      amount: string;
    };
    transactions: string;
      image: StaticImageData;
    isVerified: boolean;
  };
}

const TokenCard = ({ token }: TokenCardProps) => {
  const formatChange = (change: number) => {
    const isPositive = change >= 0;
    return (
      <span
        className={`text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}
      >
        {isPositive ? "+" : ""}
        {change}%
      </span>
    );
  };

  return (
    <Link href={`/token/${token.id}`} className="block">
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-md flex items-center justify-center overflow-hidden">
            <Image
              src={token.image}
              alt={token.name}
              width={48}
              height={48}
              className="rounded-md"
            />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-black text-lg">{token.name}</h3>
              <span className="text-sm font-medium text-gray-600">
                ({token.ticker})
              </span>
            </div>
            <div className="text-sm font-medium text-gray-600">
              {token.address} • created {token.createdTime}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-orange-600">
            {token.progress.percentage}%{" "}
            <span className="text-gray-800">{token.progress.amount}</span>
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-red-400 to-red-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${token.progress.percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            24h vol
            <span
              className={`text-sm font-medium ${token.volume24h.change >= 0 ? "text-green-600" : "text-red-600"}`}
            >
              {token.volume24h.change >= 0 ? "+" : ""}
              {token.volume24h.change}%
            </span>
          </div>
          <div className="text-sm font-medium text-black">
            {token.volume24h.amount}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            Mcap
            <span
              className={`text-sm font-medium ${token.marketCap.change >= 0 ? "text-green-600" : "text-red-600"}`}
            >
              {token.marketCap.change >= 0 ? "+" : ""}
              {token.marketCap.change}%
            </span>
          </div>
          <div className="text-sm font-medium text-black">
            {token.marketCap.amount}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            txns
          </div>
          <div className="text-sm font-medium text-black">
            {token.transactions}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2">
        <Button className="bg-white border border-gray-200 text-black px-4 rounded-md flex items-center font-medium">
          <Zap className="h-4 w-4" />
          <span>Speed Launch</span>
        </Button>

        {token.isVerified && (
          <Tooltip content="This project passed KYC and/or audit checks">
            <div className="flex items-center gap-2 text-black border px-4 py-2 border-gray-200 rounded-md cursor-pointer">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium">Verified</span>
            </div>
          </Tooltip>
        )}
      </div>
      </div>
    </Link>
  );
};

export default TokenCard;
