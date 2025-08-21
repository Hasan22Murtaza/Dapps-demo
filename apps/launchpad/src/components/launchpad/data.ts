export interface Token {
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
}

export interface IDOProject {
  id: string;
  name: string;
  image: StaticImageData;
  abbr: string;
  tokenPrice: string;
  type: "soft" | "hard";
  targetAmount: string;
  raisedAmount: string;
  totalAllocation: string;
  participants: number;
  duration: string;
  status: "live" | "upcoming" | "ended";
  progress: number;
  timeLeft: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
  chain: string;
  isVerified: boolean;
  logo: string;
}

export interface TableToken {
  id: string;
  rank: number;
  name: string;
  ticker: string;
  chain: string;
  price: string;
  age: string;
  txns: string;
  volume: string;
  liquidity: string;
  mcap: string;
  bondingCurve: string;
  onChain5m: number;
  onChain30m: number;
  onChain1h: number;
  onChain24h: number;
  logo: string;
  image: StaticImageData;
}

export interface RaiseToken {
  id: string;
  rank: number;
  name: string;
  ticker: string;
  chain: string;
  targetRaise: string;
  amountRaised: string;
  participants: string;
  liquidity: string;
  timeLeft: string;
  kyc: "Verified" | "Pending" | "None";
  status: "Live" | "Upcoming" | "Ended";
  change24h: number;
  logo: string;
  image: StaticImageData;
}
import bbn from "@/assets/cryptoBB.png";
import trez from "@/assets/crypto.png";
import log from "@/assets/cryptocash.png";
import bird from "@/assets/cryptogreen.png";
import prime from "@/assets/cryptoprime.png";
import avatar from "@/assets/cryptoavatar.png";
import fyre from "@/assets/cryptolight.png";
import { StaticImageData } from "next/image";

export const dummyTokens: Token[] = [
  {
    id: "1",
    name: "Big Bunnies",
    image: bbn,
    ticker: "BBNY",
    address: "keeta_an....64675su",
    createdTime: "5m ago",
    progress: {
      percentage: 10,
      amount: "$3.3K"
    },
    volume24h: {
      change: 53.1,
      amount: "$5.5K"
    },
    marketCap: {
      change: 53.1,
      amount: "$500,000"
    },
    transactions: "1,000",
    isVerified: false
  },
  {
    id: "2",
    name: "Treez",
    ticker: "TREZ",
    address: "keeta_an....64675su",
    createdTime: "5m ago",
    progress: {
      percentage: 70,
      amount: "$3.3K"
    },
    volume24h: {
      change: 53.1,
      amount: "$5.5K"
    },
    marketCap: {
      change: 53.1,
      amount: "$500,000"
    },
    transactions: "1,000",
    image: trez,
    isVerified: true
  },
  {
    id: "3",
    name: "LOG",
    ticker: "LOG",
    address: "keeta_an....64675su",
    createdTime: "5m ago",
    progress: {
      percentage: 100,
      amount: "$3.3K"
    },
    volume24h: {
      change: 53.1,
      amount: "$5.5K"
    },
    marketCap: {
      change: 53.1,
      amount: "$500,000"
    },
    transactions: "1,000",
    image: log,
    isVerified: true
  },
  {
    id: "4",
    name: "Big Bunnies",
    ticker: "BBNY",
    address: "keeta_an....64675su",
    createdTime: "5m ago",
    progress: {
      percentage: 10,
      amount: "$3.3K"
    },
    volume24h: {
      change: 53.1,
      amount: "$5.5K"
    },
    marketCap: {
      change: 53.1,
      amount: "$500,000"
    },
    transactions: "1,000",
    image: bbn,
    isVerified: false
  },
  {
    id: "5",
    name: "Treez",
    ticker: "TREZ",
    address: "keeta_an....64675su",
    createdTime: "5m ago",
    progress: {
      percentage: 10,
      amount: "$3.3K"
    },
    volume24h: {
      change: 53.1,
      amount: "$5.5K"
    },
    marketCap: {
      change: 53.1,
      amount: "$500,000"
    },
    transactions: "1,000",
    image: trez,
    isVerified: true
  },
  {
    id: "6",
    name: "LOG",
    ticker: "LOG",
    address: "keeta_an....64675su",
    createdTime: "5m ago",
    progress: {
      percentage: 10,
      amount: "$3.3K"
    },
    volume24h: {
      change: 53.1,
      amount: "$5.5K"
    },
    marketCap: {
      change: 53.1,
      amount: "$500,000"
    },
    transactions: "1,000",
    image: log,
    isVerified: true
  }
];

export const idoProjects: IDOProject[] = [
  {
    id: "1",
    name: "Hypervent",
    abbr: "HVT",
    tokenPrice: "0.135 USDT",
    type: "soft",
    targetAmount: "10,000 - 100,000 USDT",
    raisedAmount: "$55,000",
    totalAllocation: "500,000 HVT",
    participants: 1000,
    duration: "7 days",
    status: "live",
    progress: 80,
    timeLeft: {
      days: 0,
      hours: 12,
      minutes: 35,
      seconds: 10
    },
    chain: "BSC",
    isVerified: true,
    logo: "hypervent",
    image: avatar
  },
  {
    id: "2",
    name: "The Gunnaz",
    abbr: "GUNNAZ",
    tokenPrice: "0.125 USDT",
    type: "soft",
    targetAmount: "100,000 USDT",
    raisedAmount: "$0",
    totalAllocation: "500,000 HVT",
    participants: 0,
    duration: "7 days",
    status: "upcoming",
    progress: 0,
    timeLeft: {
      days: 2,
      hours: 12,
      minutes: 35,
      seconds: 10
    },
    chain: "BSC",
    isVerified: true,
    logo: "gunnaz",
    image: bird
  },
  {
    id: "3",
    name: "Fightmazon Prime",
    abbr: "PRIME",
    tokenPrice: "0.135 USDT",
    type: "hard",
    targetAmount: "100,000 USDT",
    raisedAmount: "$55,000",
    totalAllocation: "500,000 HVT",
    participants: 1000,
    duration: "7 days",
    status: "ended",
    progress: 40,
    timeLeft: {
      days: 2,
      hours: 12,
      minutes: 35,
      seconds: 10
    },
    chain: "BSC",
    isVerified: false,
    logo: "fightmazon",
    image: prime
  }
];

export const tableTokens: TableToken[] = [
  {
    id: "1",
    rank: 1,
    name: "FYRE",
    ticker: "FYRE",
    chain: "BSC",
    price: "$90,000.26",
    age: "5m",
    txns: "25,000",
    volume: "$500K",
    liquidity: "$500K",
    mcap: "$500K",
    bondingCurve: "•",
    onChain5m: -2.46,
    onChain30m: -2.40,
    onChain1h: -2.46,
    onChain24h: -2.46,
    logo: "fyre",
    image: fyre
  },
  {
    id: "2",
    name: "BL2RD",
    ticker: "BL2RD",
    chain: "BSC",
    price: "$0.32",
    age: "5m",
    txns: "30,500",
    volume: "$750K",
    liquidity: "$650K",
    mcap: "$620K",
    bondingCurve: "•",
    onChain5m: 9.12,
    onChain30m: 9.12,
    onChain1h: 9.12,
    onChain24h: 9.12,
    logo: "bl2rd",
    rank: 2,
    image: fyre
  },
  {
    id: "3",
    name: "CRYPTR",
    ticker: "CRYPTR",
    chain: "BSC",
    price: "$0.25",
    age: "5m",
    txns: "22,100",
    volume: "$1M",
    liquidity: "$750K",
    mcap: "$450K",
    bondingCurve: "•",
    onChain5m: 11.76,
    onChain30m: 11.76,
    onChain1h: 11.76,
    onChain24h: 11.76,
    logo: "cryptr",
    rank: 3,
    image: fyre
  },
  {
    id: "4",
    name: "VORTEX",
    ticker: "VORTEX",
    chain: "BSC",
    price: "$0.25",
    age: "5m",
    txns: "45,600",
    volume: "$250K",
    liquidity: "$300K",
    mcap: "$780K",
    bondingCurve: "•",
    onChain5m: 8.88,
    onChain30m: 8.88,
    onChain1h: 8.88,
    onChain24h: 8.88,
    logo: "vortex",
    rank: 4,
    image: fyre
  },
  {
    id: "5",
    name: "NEXUS",
    ticker: "NEXUS",
    chain: "BSC",
    price: "$0.20",
    age: "5m",
    txns: "18,750",
    volume: "$1.6M",
    liquidity: "$850K",
    mcap: "$420K",
    bondingCurve: "•",
    onChain5m: -7.50,
    onChain30m: -7.50,
    onChain1h: -7.50,
    onChain24h: -7.50,
    logo: "nexus",
    rank: 5,
    image: fyre
  }
];

export const raiseTokens: RaiseToken[] = [
  {
    id: "1",
    rank: 1,
    name: "FYRE",
    ticker: "FYRE",
    chain: "BSC",
    targetRaise: "35,000 USDT",
    amountRaised: "25,000",
    participants: "$500K",
    liquidity: "3d 35m",
    timeLeft: "3d 35m",
    kyc: "Verified",
    status: "Upcoming",
    change24h: -2.45,
    logo: "fyre",
    image: fyre
  },
  {
    id: "2",
    rank: 2,
    name: "BL2RD",
    ticker: "BL2RD",
    chain: "BSC",
    targetRaise: "35,000 USDT",
    amountRaised: "30,500",
    participants: "$650K",
    liquidity: "3d 35m",
    timeLeft: "3d 35m",
    kyc: "Verified",
    status: "Upcoming",
    change24h: 9.12,
    logo: "bl2rd",
    image: fyre
  },
  {
    id: "3",
    rank: 3,
    name: "CRYPTR",
    ticker: "CRYPTR",
    chain: "BSC",
    targetRaise: "35,000 USDT",
    amountRaised: "22,100",
    participants: "$750K",
    liquidity: "3d 35m",
    timeLeft: "3d 35m",
    kyc: "Verified",
    status: "Upcoming",
    change24h: 11.76,
    logo: "cryptr",
    image: fyre
  },
  {
    id: "4",
    rank: 4,
    name: "VORTEX",
    ticker: "VORTEX",
    chain: "BSC",
    targetRaise: "35,000 USDT",
    amountRaised: "45,600",
    participants: "$300K",
    liquidity: "3d 35m",
    timeLeft: "3d 35m",
    kyc: "Verified",
    status: "Ended",
    change24h: 8.88,
    logo: "vortex",
    image: fyre
  },
  {
    id: "5",
    rank: 5,
    name: "NEXUS",
    ticker: "NEXUS",
    chain: "BSC",
    targetRaise: "35,000 USDT",
    amountRaised: "18,750",
    participants: "$850K",
    liquidity: "3d 35m",
    timeLeft: "3d 35m",
    kyc: "Verified",
    status: "Ended",
    change24h: -7.50,
    logo: "nexus",
    image: fyre
  }
];