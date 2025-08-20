import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { TrendingUp, TrendingDown } from "lucide-react";

type Token = {
  symbol: string;
  name: string;
  priceUsd: string;
  changePct: string;
  direction: "up" | "down";
};

const DUMMY_TOKENS: Token[] = [
  { symbol: "TR", name: "TROLL", priceUsd: "$0.17", changePct: "+76.8%", direction: "up" },
  { symbol: "catwif", name: "MASK", priceUsd: "$0.02", changePct: "+53.1%", direction: "up" },
  { symbol: "K", name: "KARRAT", priceUsd: "$0.07", changePct: "+28.8%", direction: "up" },
  { symbol: "House", name: "House", priceUsd: "$0.03", changePct: "+60.6%", direction: "up" },
  { symbol: "Talos", name: "T", priceUsd: "$0.14", changePct: "+42%", direction: "down" },
  { symbol: "庄", name: "BUNDLE", priceUsd: "$0.02", changePct: "+28.7%", direction: "up" },
  { symbol: "K", name: "KARRAT", priceUsd: "$0.07", changePct: "+28.8%", direction: "up" },
  { symbol: "庄", name: "BUNDLE", priceUsd: "$0.02", changePct: "+28.7%", direction: "up" },
  // more for multiple pages
  { symbol: "DOGE", name: "DOGE", priceUsd: "$0.12", changePct: "+5.3%", direction: "up" },
  { symbol: "PEPE", name: "PEPE", priceUsd: "$0.0001", changePct: "-2.1%", direction: "down" },
  { symbol: "SOL", name: "Sol", priceUsd: "$142.20", changePct: "+1.4%", direction: "up" },
  { symbol: "ETH", name: "Ether", priceUsd: "$3,212", changePct: "+0.8%", direction: "up" },
  { symbol: "BTC", name: "Bitcoin", priceUsd: "$63,120", changePct: "-0.6%", direction: "down" },
  { symbol: "UNI", name: "Uniswap", priceUsd: "$7.41", changePct: "+3.2%", direction: "up" },
  { symbol: "ARB", name: "Arbitrum", priceUsd: "$1.12", changePct: "+0.5%", direction: "up" },
  { symbol: "TIA", name: "Celestia", priceUsd: "$6.12", changePct: "-1.2%", direction: "down" },
];

function TokenCard({ token }: { token: Token }) {
  const isUp = token.direction === "up";
  return (
    <Card className="py-4">
      <CardContent className="lg:px-4 px-2">
        <div className="grid grid-cols-[48px_1fr_auto] items-center gap-4">
          <div className="size-12 rounded-full bg-black" />
          <div className="grid gap-1">
            <div className="grid grid-flow-col auto-cols-max items-center gap-2 text-black">
              <span className="font-semibold uppercase">{token.symbol}</span>
              <span className="text-gray-500">{token.name}</span>
            </div>
            <div className="grid grid-flow-col auto-cols-max items-center gap-3 text-sm">
              <span className="text-gray-700">{token.priceUsd}</span>
              <span className={isUp ? "text-emerald-600" : "text-red-600"}>
                {token.changePct} {isUp ? "up" : "down"}
              </span>
            </div>
          </div>
          <div className={isUp ? "text-emerald-600" : "text-red-600"}>
            {isUp ? <TrendingUp className="size-6" /> : <TrendingDown className="size-6" />}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function TokensCarousel() {
  const columns = chunk(DUMMY_TOKENS, 2);
  return (
    <Carousel className="w-full" opts={{ align: "start", slidesToScroll: 1 }}>
      <CarouselContent>
        {columns.map((colTokens) => (
          <CarouselItem
            key={`col-${colTokens.map((t) => t.symbol).join("-")}`}
            className="basis-full sm:basis-1/2 lg:basis-1/4"
          >
            <div className="grid grid-cols-1 gap-4">
              {colTokens.map((token) => (
                <TokenCard key={`${token.symbol}-${token.priceUsd}-${token.changePct}`} token={token} />
              ))}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="lg:block hidden" />
      <CarouselNext className="lg:block hidden" />
    </Carousel>
  );
}

// utils
function chunk<T>(arr: T[], size: number): T[][] {
  const res: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    res.push(arr.slice(i, i + size));
  }
  return res;
}
