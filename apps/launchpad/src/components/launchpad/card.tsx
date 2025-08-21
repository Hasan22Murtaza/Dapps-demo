import { Copy, Zap, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    image: string;
    isVerified: boolean;
  };
}

const TokenCard = ({ token }: TokenCardProps) => {
  const formatAddress = (address: string) => {
    return `${address.slice(0, 8)}...${address.slice(-8)}`;
  };

  const formatChange = (change: number) => {
    const isPositive = change >= 0;
    return (
      <span className={`text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {isPositive ? '+' : ''}{change}%
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
            {token.ticker.slice(0, 2)}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">
              {token.name} ({token.ticker})
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>{formatAddress(token.address)}</span>
              <button className="hover:text-gray-700">
                <Copy className="h-3 w-3" />
              </button>
            </div>
            <p className="text-xs text-gray-400">created {token.createdTime}</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-orange-600">
            {token.progress.percentage}% {token.progress.amount}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-red-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${token.progress.percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="text-sm text-gray-500 mb-1">24h vol</div>
          {formatChange(token.volume24h.change)}
          <div className="text-sm font-medium text-gray-900">{token.volume24h.amount}</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-gray-500 mb-1">Mcap</div>
          {formatChange(token.marketCap.change)}
          <div className="text-sm font-medium text-gray-900">{token.marketCap.amount}</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-gray-500 mb-1">txns</div>
          <div className="text-sm font-medium text-gray-900">{token.transactions}</div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <Button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
          <Zap className="h-4 w-4" />
          <span>Speed Launch</span>
        </Button>
        
        {token.isVerified && (
          <div className="flex items-center space-x-2 text-green-600">
            <CheckCircle className="h-4 w-4" />
            <span className="text-sm font-medium">Verified</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TokenCard;