import { tableTokens, raiseTokens } from "./data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";

interface TokenTableProps {
  tableType?: "speed-launch" | "raise";
}

const TokenTable = ({ tableType = "speed-launch" }: TokenTableProps) => {
  const formatChange = (change: number) => {
    const isPositive = change >= 0;
    return (
      <span className={`text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {isPositive ? '+' : ''} {change.toFixed(2)}%
      </span>
    );
  };

  const getChainIcon = (chain: string) => {
    const chainIcons: Record<string, string> = {
      'BSC': '🟡',
      'ETH': '🔵', 
      'SOL': '🟣',
      'BASE': '🔴'
    };
    return chainIcons[chain] || '⚪';
  };

  const getBondingCurveProgress = (change24h: number) => {
    // Convert 24h change to progress percentage (0-100%)
    // Normalize the change to a 0-100 scale, treating -50% to +50% as the full range
    const normalizedChange = Math.max(0, Math.min(100, (change24h + 50) * 2));
    return Math.round(normalizedChange);
  };

  const getStatusBadge = (status: string) => {
    const statusColors = {
      "Live": "bg-green-100 text-green-800",
      "Upcoming": "bg-orange-100 text-orange-800", 
      "Ended": "bg-red-100 text-red-800"
    };
    return statusColors[status as keyof typeof statusColors] || "bg-gray-100 text-gray-800";
  };

  const renderSpeedLaunchTable = () => (
    <Table>
      <TableHeader className="">
        <TableRow>
          <TableHead className="text-xs font-medium text-gray-500">#</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Tokens</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Chain</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Price</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Age</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Txns</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Volume</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Liquidity</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Mcap</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Bonding Curve</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">5m Change</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">30m Change</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">1h Change</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">24h Change</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="bg-white">
        {tableTokens.map((token) => (
          <TableRow key={token.id} className="border-b border-gray-200">
            <TableCell className="text-sm font-medium text-gray-900">
              {token.rank}
            </TableCell>
            <TableCell>
              <div className="flex items-center space-x-3">
                <Image src={token.image} alt={token.name} width={30} height={30} />
                <div>
                  <div className="text-sm flex gap-1 font-medium text-gray-900">
                    <span className="font-semibold">{token.name}</span>     
                    <span className="text-gray-500">{token.ticker}</span>
                  </div>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex w-6 h-6 items-center space-x-2 rounded-full">
                <Image src={token.image} alt={token.name} width={20} height={20} className="rounded-full" />
              </div>
            </TableCell>
            <TableCell className="text-sm font-medium text-gray-900">
              {token.price}
            </TableCell>
            <TableCell className="text-sm text-gray-500">
              {token.age}
            </TableCell>
            <TableCell className="text-sm text-gray-500">
              {token.txns}
            </TableCell>
            <TableCell className="text-sm text-gray-500">
              {token.volume}
            </TableCell>
            <TableCell className="text-sm text-gray-500">
              {token.liquidity}
            </TableCell>
            <TableCell className="text-sm text-gray-500">
              {token.mcap}
            </TableCell>
            <TableCell>
              <div className="w-full px-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-[#FA886D] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${getBondingCurveProgress(token.onChain24h)}%` }}
                  ></div>
                </div>
              </div>
            </TableCell>
            <TableCell>
              {formatChange(token.onChain5m)}
            </TableCell>
            <TableCell>
              {formatChange(token.onChain30m)}
            </TableCell>
            <TableCell>
              {formatChange(token.onChain1h)}
            </TableCell>
            <TableCell>
              {formatChange(token.onChain24h)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  const renderRaiseTable = () => (
    <Table>
      <TableHeader className="">
        <TableRow>
          <TableHead className="text-xs font-medium text-gray-500">#</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Tokens</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Chain</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Target Raise</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Amount Raised</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Participants</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Liquidity</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Time Left</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">KYC</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">Status</TableHead>
          <TableHead className="text-xs font-medium text-gray-500">24h Change</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="bg-white">
        {raiseTokens.map((token) => (
          <TableRow key={token.id} className="border-b border-gray-200">
            <TableCell className="text-sm font-medium text-gray-900">
              {token.rank}
            </TableCell>
            <TableCell>
              <div className="flex items-center space-x-3">
                <Image src={token.image} alt={token.name} width={30} height={30} />
                <div>
                  <div className="text-sm flex gap-1 font-medium text-gray-900">
                    <span className="font-semibold">{token.name}</span>     
                    <span className="text-gray-500">{token.ticker}</span>
                  </div>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex w-6 h-6 items-center space-x-2 rounded-full">
                <Image src={token.image} alt={token.name} width={20} height={20} className="rounded-full" />
              </div>
            </TableCell>
            <TableCell className="text-sm font-medium text-gray-900">
              {token.targetRaise}
            </TableCell>
            <TableCell className="text-sm text-gray-500">
              {token.amountRaised}
            </TableCell>
            <TableCell className="text-sm text-gray-500">
              {token.participants}
            </TableCell>
            <TableCell className="text-sm text-gray-500">
              {token.liquidity}
            </TableCell>
            <TableCell className="text-sm text-gray-500">
              {token.timeLeft}
            </TableCell>
            <TableCell>
              <span className="text-sm text-green-600 font-medium">✓ {token.kyc}</span>
            </TableCell>
            <TableCell>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(token.status)}`}>
                {token.status}
              </span>
            </TableCell>
            <TableCell>
              {formatChange(token.change24h)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      {tableType === "speed-launch" ? renderSpeedLaunchTable() : renderRaiseTable()}
    </div>
  );
};

export default TokenTable;