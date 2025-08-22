"use client";

import { useState, useRef } from "react";
import { Search, Zap, TrendingUp, FileText, CheckCircle, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import TokenCard from "./tokencard";
import IDOCard from "./idocard";
import TokenTable from "./tokentable";
import { FilterModal, FilterData } from "@/components/ui/filter-modal";
import { dummyTokens, idoProjects } from "./data";
import { Select, SelectItem, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select";


const Launchpad = () => {
  const [activeTab, setActiveTab] = useState("speed-launches");
  const [trendingSubTab, setTrendingSubTab] = useState<"speed-launch" | "raise">("speed-launch"); // New state for trending section tabs
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [filters, setFilters] = useState<FilterData>({
    volume: { min: "", max: "" },
    marketCap: { min: "", max: "" },
    participants: { min: "", max: "" }
  });
  const [filterButtonPosition, setFilterButtonPosition] = useState({ top: 0, left: 0 });
  const filterButtonRef = useRef<HTMLButtonElement>(null);

  const filteredTokens = dummyTokens.filter(token =>
    token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.ticker.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFilterApply = (newFilters: FilterData) => {
    setFilters(newFilters);
    // You can add filtering logic here based on the filter values
    console.log("Applied filters:", newFilters);
  };

  const handleFilterButtonClick = () => {
    if (filterButtonRef.current) {
      const rect = filterButtonRef.current.getBoundingClientRect();
      setFilterButtonPosition({
        top: rect.bottom + window.scrollY + 8, // 8px gap below button
        left: rect.right - 320 + window.scrollX, // 320px is modal width, align right edges
      });
    }
    setIsFilterModalOpen(true);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "speed-launches":
        return (
          <div className="space-y-4">
            {/* Hero Section */}
            <div className="items-center my-14 h-64 flex flex-col justify-center space-y-4">
              <h1 className="lg:text-6xl text-5xl text-center font-bold text-black">Experimental tokens.</h1>
              <p className="lg:text-2xl text-base text-center text-gray-600">Fast listings. Memes welcome.</p>
            </div>

            {/* Filter Tabs */}
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-2 lg:gap-3 border-b border-gray-200 pb-3 mb-4">
              <Button 
                onClick={() => setActiveTab("speed-launches")}
                className="bg-[#FA886D] text-black text-sm sm:text-xs lg:text-base hover:bg-[#FA7A5C] border-none px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <Zap className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2" />
                <span className="hidden sm:inline">Speed Launches</span>
                <span className="sm:hidden">Speed</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("raise")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <span className="hidden sm:inline">Raise (Institutional IDO)</span>
                <span className="sm:hidden">Raise</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("trending")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <TrendingUp className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2" />
                <span className="hidden sm:inline">Trending Today</span>
                <span className="sm:hidden">Trending</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("recently-listed")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <FileText className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2" />
                <span className="hidden sm:inline">Recently Listed</span>
                <span className="sm:hidden">Recent</span>
              </Button>
            </div>

            {/* Search and Controls */}
            <div className="flex flex-row gap-4 items-center justify-between max-w-full">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search name or address"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 rounded-md border-gray-300 bg-white text-black"
                />
              </div>
              <div className="flex gap-3 items-center">
                <Button className="bg-white text-gray-600 border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-md">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                  <span className="hidden lg:block">Verified</span>
                  
                </Button>
                <Button 
                  ref={filterButtonRef}
                  onClick={handleFilterButtonClick}
                  className="bg-white relative text-black border border-gray-200 hover:bg-gray-50 px-4 py-2 rounded-md"
                >
                  <Filter className="h-4 w-4 mr-2 " />
                  <span className="hidden lg:block">Filter</span>
                  
                </Button>
              </div>
            </div>

            {/* Token Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {filteredTokens.map((token) => (
                <TokenCard key={token.id} token={token} />
              ))}
            </div>
          </div>
        );

      case "raise":
        return (
          <div className="space-y-4">
            {/* Hero Section */}
            <div className="text-center space-y-4 my-14 h-64 flex flex-col justify-center">
              <h1 className="lg:text-6xl text-center  text-3xl font-bold text-black">Raising for liquidity &</h1>
              <h1 className="lg:text-6xl text-center text-3xl font-bold text-black">marketing.</h1>
              <p className="lg:text-xl text-sm text-gray-600 text-center">Swap tokens deployed via HyperVent in seconds</p>
            </div>

            {/* Filter Tabs */}
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-2 lg:gap-3 border-b border-gray-200 pb-3 mb-4">
              <Button 
                onClick={() => setActiveTab("speed-launches")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <Zap className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2 text-orange-600" />
                <span className="hidden sm:inline">Speed Launches</span>
                <span className="sm:hidden">Speed</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("raise")}
                className="bg-[#FA886D] text-black text-sm sm:text-xs lg:text-base hover:bg-[#FA7A5C] border-none px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <span className="hidden sm:inline">Raise (Institutional IDO)</span>
                <span className="sm:hidden">Raise</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("trending")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <TrendingUp className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2" />
                <span className="hidden sm:inline">Trending Today</span>
                <span className="sm:hidden">Trending</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("recently-listed")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <FileText className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2" />
                <span className="hidden sm:inline">Recently Listed</span>
                <span className="sm:hidden">Recent</span>
              </Button>
            </div>

            {/* Search and Controls */}
            <div className="flex flex-row gap-4 items-center justify-between max-w-full">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search name or address"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 rounded-md border-gray-300 bg-white text-black"
                />
              </div>
              <div className="flex gap-3 items-center">
              
                <div className="hidden lg:flex gap-1 bg-gray-100 rounded-md lg:px-2 px-1 py-1">
                <Button className="bg-white text-black border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-md">
                  Live (0)
                </Button>
                <Button className="bg-white text-black border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-md">
                  Upcoming (0)
                </Button>
                <Button className="bg-white text-black border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-md">
                  Ended (0)
                </Button>
                </div>
                <Button className="bg-white text-gray-600 border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-md">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                  <span className="hidden lg:block">Verified</span>
                </Button>
                <Button 
                  onClick={handleFilterButtonClick}
                  className="bg-white relative text-black border border-gray-200 hover:bg-gray-50 px-4 py-2 rounded-md"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  <span className="hidden lg:block">Filter</span>
                </Button>
                
              </div>
            </div>

            {/* Status Buttons Row */}
            <div className="flex gap-1 justify-center bg-gray-100 lg:hidden rounded-md px-1 py-1 w-fit">
              <Button className="bg-white text-black border border-gray-200 hover:bg-gray-100 px-3 py-2 rounded-md">
                Live (0)
              </Button>
              <Button className="bg-white text-black border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-md">
                Upcoming (0)
              </Button>
              <Button className="bg-white text-black border border-gray-200 hover:bg-gray-100 px-3 py-2 rounded-md">
                Ended (0)
              </Button>
            </div>

            {/* IDO Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {idoProjects.map((project) => (
                <IDOCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        );

      case "trending":
        return (
          <div className="space-y-4">
            {/* Hero Cards Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 mt-4 lg:mt-8 mb-8 lg:mb-20 max-w-6xl mx-auto">
              {/* Launch Your Project Card */}
              <div className="bg-gradient-to-br from-pink-50 to-orange-50 min-h-[200px] lg:min-h-[280px] rounded-3xl px-4 lg:px-8 py-4 lg:py-6 flex flex-col justify-between">
                <div className="space-y-2 lg:space-y-2 flex-1">
                  <h2 className="text-2xl lg:text-5xl font-bold text-black leading-tight">
                    Launch your<br />project your way
                  </h2>
                  <p className="text-sm lg:text-lg text-gray-600 leading-relaxed">
                    Choose Raise Mode for KYC-backed credibility, or<br className="hidden lg:block" />
                    Speed Launch for instant, bonding-curve liquidity
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 lg:gap-3 mt-4 flex-shrink-0">
                  <Button className="bg-black text-white hover:bg-gray-800 px-4 lg:px-6 py-2 lg:py-3 rounded-lg font-medium text-sm lg:text-base">
                    Speed Launch
                  </Button>
                  <Button className="bg-[#FA886D] text-white hover:bg-[#FA7A5C] border-none px-4 lg:px-6 py-2 lg:py-3 rounded-lg font-medium text-sm lg:text-base">
                    Start a Raise
                  </Button>
                </div>
              </div>

              {/* Discover Card */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-[200px] lg:min-h-[280px] rounded-3xl px-4 lg:px-8 py-4 lg:py-6 flex flex-col justify-between">
                <div className="space-y-2 lg:space-y-4 flex-1">
                  <h2 className="text-2xl lg:text-5xl font-bold text-black leading-tight">
                    Discover<br />the next big thing
                  </h2>
                  <p className="text-sm lg:text-lg text-gray-600 leading-relaxed">
                    Browse verified raises and lightning-fast speed<br className="hidden lg:block" />
                    launches across Keeta, Solana, Base, BSC, and<br className="hidden lg:block" />
                    Ethereum
                  </p>
                </div>
                <div className="flex-shrink-0 mt-4">
                  <Button className="bg-[#FA886D] text-white hover:bg-[#FA7A5C] border-none px-4 lg:px-6 py-2 lg:py-3 rounded-lg font-medium text-sm lg:text-base w-full">
                    Explore Projects
                  </Button>
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-2 lg:gap-3 border-b border-gray-200 pb-3 mb-4">
              <Button 
                onClick={() => setActiveTab("speed-launches")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <Zap className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2" />
                <span className="hidden sm:inline">Speed Launches</span>
                <span className="sm:hidden">Speed</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("raise")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <span className="hidden sm:inline">Raise (Institutional IDO)</span>
                <span className="sm:hidden">Raise</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("trending")}
                className="bg-[#FA886D] text-black text-sm sm:text-xs lg:text-base hover:bg-[#FA7A5C] border-none px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <TrendingUp className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2" />
                <span className="hidden sm:inline">Trending Today</span>
                <span className="sm:hidden">Trending</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("recently-listed")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <FileText className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2" />
                <span className="hidden sm:inline">Recently Listed</span>
                <span className="sm:hidden">Recent</span>
              </Button>
            </div>

            {/* Search and Controls */}
            <div className="flex flex-row gap-4 items-center justify-between max-w-full">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search name or address"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 rounded-md border-gray-300 bg-white text-black"
                />
              </div>
              <div className="flex gap-3 items-center">
                <div className="hidden lg:block">
                  <Select> 
                    <SelectTrigger className="bg-white text-black border border-gray-200 px-3 py-3 rounded-md w-full">
                      <SelectValue placeholder="🟡 BSC" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border border-gray-200 shadow-lg">
                      <SelectItem value="bsc" className="text-black hover:bg-gray-50 focus:bg-gray-50 focus:text-black">🟡 BSC</SelectItem>
                      <SelectItem value="eth" className="text-black hover:bg-gray-50 focus:bg-gray-50 focus:text-black">🔵 Ethereum</SelectItem>
                      <SelectItem value="sol" className="text-black hover:bg-gray-50 focus:bg-gray-50 focus:text-black">🟣 Solana</SelectItem>
                      <SelectItem value="base" className="text-black hover:bg-gray-50 focus:bg-gray-50 focus:text-black">🔴 Base</SelectItem>
                      <SelectItem value="keeta" className="text-black hover:bg-gray-50 focus:bg-gray-50 focus:text-black">🟢 Keeta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="bg-white text-gray-600 border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-md">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                  <span className="hidden lg:block">Verified</span>
                </Button>
                <Button 
                  onClick={handleFilterButtonClick}
                  className="bg-white relative text-black border border-gray-200 hover:bg-gray-50 px-4 py-2 rounded-md"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  <span className="hidden lg:block">Filter</span>
                </Button>
              </div>
            </div>

            {/* Sub-tabs Row */}
            <div className="flex bg-gray-100 rounded-md px-2 py-1 gap-2 w-fit">
              <Button 
                onClick={() => setTrendingSubTab("speed-launch")}
                className={`px-3 lg:px-4 py-2 rounded-md transition-colors text-sm ${
                  trendingSubTab === "speed-launch" 
                    ? "bg-white text-black hover:bg-gray-100 shadow-sm" 
                    : "bg-transparent text-black border border-gray-200"
                }`}
              >
                Speed Launch
              </Button>
              <Button 
                onClick={() => setTrendingSubTab("raise")}
                className={`px-3 lg:px-4 py-2 rounded-md transition-colors text-sm ${
                  trendingSubTab === "raise" 
                    ? "bg-white text-black shadow-sm" 
                    : "bg-transparent text-black border border-gray-200"
                }`}
              >
                Raise
              </Button>
            </div>

            {/* Token Table */}
            <TokenTable tableType={trendingSubTab} />
          </div>
        );

      case "recently-listed":
        return (
          <div className="space-y-4">
            {/* Hero Cards Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 mt-4 lg:mt-8 mb-8 lg:mb-20 max-w-6xl mx-auto">
              {/* Launch Your Project Card */}
              <div className="bg-gradient-to-br from-pink-50 to-orange-50 min-h-[200px] lg:min-h-[280px] rounded-3xl px-4 lg:px-8 py-4 lg:py-6 flex flex-col justify-between">
                <div className="space-y-2 lg:space-y-4 flex-1">
                  <h2 className="text-2xl lg:text-5xl font-bold text-black leading-tight">
                    Launch your<br />project your way
                  </h2>
                  <p className="text-sm lg:text-lg text-gray-600 leading-relaxed">
                    Choose Raise Mode for KYC-backed credibility, or<br className="hidden lg:block" />
                    Speed Launch for instant, bonding-curve liquidity
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 lg:gap-3 mt-4 flex-shrink-0">
                  <Button className="bg-black text-white hover:bg-gray-800 px-4 lg:px-6 py-2 lg:py-3 rounded-lg font-medium text-sm lg:text-base">
                    Speed Launch
                  </Button>
                  <Button className="bg-[#FA886D] text-white hover:bg-[#FA7A5C] border-none px-4 lg:px-6 py-2 lg:py-3 rounded-lg font-medium text-sm lg:text-base">
                    Start a Raise
                  </Button>
                </div>
              </div>

              {/* Discover Card */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-[200px] lg:min-h-[280px] rounded-3xl px-4 lg:px-8 py-4 lg:py-6 flex flex-col justify-between">
                <div className="space-y-2 lg:space-y-4 flex-1">
                  <h2 className="text-2xl lg:text-5xl font-bold text-black leading-tight">
                    Discover<br />the next big thing
                  </h2>
                  <p className="text-sm lg:text-lg text-gray-600 leading-relaxed">
                    Browse verified raises and lightning-fast speed<br className="hidden lg:block" />
                    launches across Keeta, Solana, Base, BSC, and<br className="hidden lg:block" />
                    Ethereum
                  </p>
                </div>
                <div className="flex-shrink-0 mt-4">
                  <Button className="bg-[#FA886D] text-white hover:bg-[#FA7A5C] border-none px-4 lg:px-6 py-2 lg:py-3 rounded-lg font-medium text-sm lg:text-base w-full">
                    Explore Projects
                  </Button>
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-2 lg:gap-3 border-b border-gray-200 pb-3 mb-4">
              <Button 
                onClick={() => setActiveTab("speed-launches")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <Zap className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2" />
                <span className="hidden sm:inline">Speed Launches</span>
                <span className="sm:hidden">Speed</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("raise")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <span className="hidden sm:inline">Raise (Institutional IDO)</span>
                <span className="sm:hidden">Raise</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("trending")}
                className="bg-white text-black text-sm sm:text-xs lg:text-base border border-gray-300 hover:bg-gray-50 px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <TrendingUp className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2" />
                <span className="hidden sm:inline">Trending Today</span>
                <span className="sm:hidden">Trending</span>
              </Button>
              <Button 
                onClick={() => setActiveTab("recently-listed")}
                className="bg-[#FA886D] text-black text-sm sm:text-xs lg:text-base hover:bg-[#FA7A5C] border-none px-4 sm:px-3 lg:px-6 py-3 sm:py-2 rounded-lg flex-shrink-0 flex items-center justify-center sm:justify-start">
                <FileText className="h-4 w-4 sm:h-3 sm:w-3 lg:h-4 lg:w-4 mr-2 lg:mr-2" />
                <span className="hidden sm:inline">Recently Listed</span>
                <span className="sm:hidden">Recent</span>
              </Button>
            </div>

            {/* Search and Controls */}
            <div className="flex flex-row gap-4 items-center justify-between max-w-full">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search name or address"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 rounded-md border-gray-300 bg-white text-black"
                />
              </div>
              <div className="flex gap-3 items-center">
                <div className="hidden lg:flex gap-2">
                  <Button className="bg-[#FA886D] text-white hover:bg-[#FA7A5C] border-none px-4 py-2 rounded-lg">
                    Speed Launch
                  </Button>
                  <Button className="bg-white text-black border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg">
                    Raise
                  </Button>
                </div>
                <Button className="bg-white text-gray-600 border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-md">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                  <span className="hidden lg:block">Verified</span>
                </Button>
                <Button 
                  onClick={handleFilterButtonClick}
                  className="bg-white relative text-black border border-gray-200 hover:bg-gray-50 px-4 py-2 rounded-md"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  <span className="hidden lg:block">Filter</span>
                </Button>
              </div>
            </div>

          </div>
        );

      
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {renderTabContent()}
      </div>
      
      {/* Filter Modal */}
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApply={handleFilterApply}
        position={filterButtonPosition}
      />
    </div>
  );
};

export default Launchpad;
