"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";
import MyToken from "../MyToken";
import LiquidityManager from "../LiquidityManager";
import LaunchpadManager from "../LaunchpadManager";
import TokenManager from "../TokenManager";
import { ChevronRightIcon } from "lucide-react";

const SubTabs = () => {
  const [activeTab, setActiveTab] = useState("My Tokens");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  const tabs = [
    {
      label: "My Tokens",
      id: "My Tokens",
    },
    {
      label: "Liquidity Manager",
      id: "Liquidity Manager",
    },
    {
      label: "Token Manager",
      id: "Token Manager",
    },
    {
      label: "Launchpad Manager",
      id: "Launchpad Manager",
    },
  ];

  return (
    <>
      <div className="bg-white max-w-7xl mx-auto lg:px-8 px-2">
        <div className="grid lg:grid-cols-4 grid-cols-2 lg:w-fit  flex-col items-center justify-start border-b border-gray-200 gap-4 overflow-x-auto">
          {tabs.map((tab, index) => (
            <button
              key={index + 1}
              onClick={() => handleTabClick(tab.id)}
              className={cn(
                "text-sm font-medium text-gray-500 cursor-pointer hover:text-gray-700 px-4 py-2 transition-colors",
                activeTab === tab.id &&
                  "text-semibold text-gray-900 border-b-3 border-orange-500"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-[#F8F9FA] w-full min-h-[calc(100vh-105px)] p-6 overflow-hidden">
        <div className="mt-2 max-w-7xl lg:px-8 mx-auto">
          {activeTab === "My Tokens" && <MyToken />}
          {activeTab === "Liquidity Manager" && <LiquidityManager />}
          {activeTab === "Launchpad Manager" && <LaunchpadManager />}
          {activeTab === "Token Manager" && <TokenManager />}
        </div>
      </div>
    </>
  );
};

export default SubTabs;
