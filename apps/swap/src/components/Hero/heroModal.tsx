import React from "react";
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

const HeroModal = () => {
  return (
    <div className="w-6/7 text-black h-full bg-white rounded-lg shadow-md border border-gray-200">
      <div className="px-6 py-8 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">Swap</h1>
          <div className="flex items-center gap-4">
            <Image src={graph} alt="graph" width={20} height={20} />
            <Image src={setting} alt="setting" width={20} height={20} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="bg-[#F8F8F8] p-2 rounded-md flex flex-col gap-2">
            <span className="flex justify-start font-semibold text-gray-700">
              From
            </span>
            <div className="flex justify-between">
              <input
                type="text"
                placeholder="0.00"
                className="border-none text-2xl outline-none text-black py-2 rounded-md"
              />
              <Select>
                <SelectTrigger className="w-1/4">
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
            <span className="flex justify-start text-gray-700">$0.00</span>
          </div>
          <div className="bg-[#F8F8F8] p-2 rounded-md flex flex-col gap-2">
            <span className="flex justify-start font-semibold text-gray-700">
              To
            </span>
            <div className="flex justify-between">
              <input
                type="text"
                placeholder="0.00"
                className="border-none text-2xl outline-none text-black py-2 rounded-md"
              />
              <Select>
                <SelectTrigger className="w-1/4">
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
            <span className="flex justify-start text-gray-700">$0.00</span>
          </div>
        </div>
        <div className="my-2">
          <Button className="bg-[#FF886D] px-6 py-2 rounded-lg text-base font-semibold w-full">
            Connect Wallet
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroModal;
