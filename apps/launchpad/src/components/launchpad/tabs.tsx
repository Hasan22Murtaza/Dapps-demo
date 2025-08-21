"use client";

import { useState } from "react";
import { Search, Zap, Camera, Flame, FileText, CheckCircle, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";

interface Tab {
  id: string;
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
}

interface TabsProps {
  onTabChange: (tabId: string) => void;
}

const Tabs = ({ onTabChange }: TabsProps) => {
  const [activeTab, setActiveTab] = useState("speed-launches");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChain, setSelectedChain] = useState("BSC");

  const tabs: Tab[] = [
    {
      id: "speed-launches",
      label: "Speed Launches",
      icon: <Zap className="h-4 w-4" />,
      isActive: true,
    },
    {
      id: "raise",
      label: "Raise (Institutional IDO)",
      icon: <Camera className="h-4 w-4" />,
      isActive: false,
    },
    {
      id: "trending",
      label: "Trending Today",
      icon: <Flame className="h-4 w-4" />,
      isActive: false,
    },
    // {
    //   id: "recently-listed",
    //   label: "Recently Listed",
    //   icon: <FileText className="h-4 w-4" />,
    //   isActive: false,
    // },
  ];

  const chains = [
    { id: "BSC", name: "BSC", icon: "🟢" },
    { id: "ETH", name: "Ethereum", icon: "🔵" },
    { id: "SOL", name: "Solana", icon: "🟣" },
    { id: "BASE", name: "Base", icon: "🔴" },
    { id: "KEETA", name: "Keeta", icon: "🟡" },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    onTabChange(tabId);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-3 mb-6">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`flex text-black items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              activeTab === tab.id
                ? "bg-[#FA886D] text-white hover:bg-[#FA888D] border-none"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            {tab.icon}
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600 h-4 w-4" />
          <Input
            type="text"
            placeholder="Search name or address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 text-black pr-4 py-3 rounded-lg border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white"
          />
        </div>
        
        {/* Chain Selector */}
        <Select>
          <SelectTrigger className="flex items-center bg-white gap-2 px-4 py-3 border border-gray-200 text-gray-700 hover:bg-gray-50 min-w-[120px]">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            {selectedChain}
          </SelectTrigger>
          <SelectContent align="end" className="w-48 bg-white text-black">
            {chains.map((chain) => (
              <SelectItem
                key={chain.id}
                value={chain.id}
                onClick={() => setSelectedChain(chain.id)}
                className="flex items-center gap-2"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                {chain.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            className="px-4 py-3 border border-gray-200 text-gray-700 hover:bg-gray-50 bg-white"
          >
            Speed Launch
          </Button>
          <Button
            className="flex items-center gap-2 px-4 py-3 border border-gray-200 text-gray-700 hover:bg-gray-50 bg-white"
          >
            Raises
          </Button>
        </div>
        
        <div className="flex gap-3">
          <Button
            className="flex items-center gap-2 px-4 py-3 border border-green-500 text-green-600 hover:bg-gray-50 bg-white"
          >
            <CheckCircle className="h-4 w-4" />
            Verified
          </Button>
          <Button
            className="flex items-center gap-2 px-4 py-3 border border-gray-200 text-gray-700 hover:bg-gray-50 bg-white"
          >
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Tabs;
