"use client"

import React, {useState} from "react";
import { Button } from "../ui/button";
import setting from "../../assets/settings.png";
import graph from "../../assets/graph.png";
import CurrencyLogo from "../../assets/Token.png";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import ConnectModal from "../modals/connectModal";
import SettingsModal from "../modals/settings";
import SelectTokenModal from "../modals/selectToken";
import { toast } from "sonner";

const HeroModal = () => {
  const [openSettings, setOpenSettings] = useState(false);
  const [openConnect, setOpenConnect] = useState(false);
  const [openSelectToken, setOpenSelectToken] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  const [selectedToken, setSelectedToken] = useState<string | null>(null);

  const primaryLabel = !walletConnected
    ? "Connect Wallet"
    : selectedToken
    ? "Swap"
    : "Enter Amount";

  const handlePrimaryClick = () => {
    if (!walletConnected) {
      setOpenConnect(true);
      return;
    }
    if (walletConnected && !selectedToken) {
      setOpenSelectToken(true);
      return;
    }
    // Simulate swap success and reset UI back to Enter Amount state
    toast.success("Swap Complete", { description: "Your tokens are in your wallet." });
    setSelectedToken(null);
  };

  return (
    <div className="w-full lg:w-6/7 text-black h-full bg-white rounded-lg shadow-md border border-gray-200">
      <div className="lg:px-6 px-2 py-8 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl lg:text-2xl font-semibold">Swap</h1>
          <div className="flex items-center lg:gap-4 gap-2">
            <Image src={graph} alt="graph"  width={20} height={20} />
            <Image src={setting} alt="setting" className="cursor-pointer" width={20} height={20} onClick={() => setOpenSettings(true)} />
          </div>
        </div>
        
        <div className="flex flex-col lg:gap-2 gap-1">
          <div className="bg-[#F8F8F8] p-2 rounded-md flex flex-col lg:gap-2 gap-1">
            <span className="flex justify-start font-semibold text-gray-700">
              From
            </span>
            <div className="flex justify-between">
              <input
                type="text"
                placeholder="0.00"
                className="border-none lg:text-2xl text-base outline-none text-black py-2 rounded-md"
              />
              <Select>
                <SelectTrigger className="lg:w-1/4 w-1/2">
                  <SelectValue placeholder="Select token" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USDT">
                    <div className="flex items-center gap-2">
                      <Image
                        src={CurrencyLogo}
                        alt="USDT logo"
                        width={20}
                        height={20}
                      />
                      <span>USDT</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="ETH">
                    <div className="flex items-center gap-2">
                      <Image
                        src={CurrencyLogo}
                        alt="ETH logo"
                        width={20}
                        height={20}
                      />
                      <span>ETH</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <span className="flex justify-start text-gray-700 lg:text-base text-sm">$0.00</span>
          </div>
          <div className="bg-[#F8F8F8] p-2 rounded-md flex flex-col lg:gap-2 gap-1">
            <span className="flex justify-start font-semibold text-gray-700 lg:text-base text-sm">
              To
            </span>
            <div className="flex justify-between">
              <input
                type="text"
                placeholder="0.00"
                className="border-none lg:text-2xl text-base outline-none text-black py-2 rounded-md"
              />
              <Select>
                <SelectTrigger className="lg:w-1/4 w-1/2">
                  <SelectValue placeholder="Select token" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USDT">
                    <div className="flex items-center gap-2">
                      <Image
                        src={CurrencyLogo}
                        alt="USDT logo"
                        width={20}
                        height={20}
                      />
                      <span>USDT</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="ETH">
                    <div className="flex items-center gap-2">
                      <Image
                        src={CurrencyLogo}
                        alt="ETH logo"
                        width={20}
                        height={20}
                      />
                      <span>ETH</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <span className="flex justify-start text-gray-700 lg:text-base text-sm">$0.00</span>
          </div>
        </div>
        <div className="lg:my-2 my-1 ">
          <Button
            className="bg-[#FF886D] lg:px-6 px-2 py-2 rounded-lg text-base font-semibold w-full cursor-pointer"
            onClick={handlePrimaryClick}
          >
            {primaryLabel}
          </Button>
        </div>
        {walletConnected && selectedToken && (
          <div className="mt-2 border-t pt-3 space-y-2 text-sm text-gray-700">
            <div className="flex items-center justify-between"><span>Slippage</span><span className="px-2 py-1 rounded-md border text-xs">0.1%</span></div>
            <div className="flex items-center justify-between"><span>Price Impact / Fees</span><span className="text-right">&lt;0.1% / 0.23 KTA</span></div>
            <div className="flex items-center justify-between"><span>Est. Receive</span><span>12,534 HVN</span></div>
            <div className="flex items-center justify-between"><span>Type</span><span>Midpoint</span></div>
            <div className="flex items-center justify-between"><span>Order Value</span><span>--</span></div>
            <div className="flex items-center justify-between"><span>Fee</span><span>--</span></div>
            <div className="rounded-md bg-[#FFF0EC] px-3 py-2 text-[#FF886D] flex items-center justify-between">
              <span>HVN Points (Receivable)</span>
              <span className="font-semibold">300 Points</span>
            </div>
          </div>
        )}
      </div>
      <SettingsModal open={openSettings} onOpenChange={setOpenSettings} />
      <ConnectModal
        open={openConnect}
        onOpenChange={setOpenConnect}
        onConnect={(walletId) => {
          setSelectedWallet(walletId);
          setWalletConnected(true);
          toast.success("Wallet connected", {
            description: "You've successfully connected your wallet",
          });
        }}
      />
      <SelectTokenModal
        open={openSelectToken}
        onOpenChange={setOpenSelectToken}
        onSelect={(token) => {
          setSelectedToken(token.id);
         
        }}
      />
    </div>
  );
};

export default HeroModal;
