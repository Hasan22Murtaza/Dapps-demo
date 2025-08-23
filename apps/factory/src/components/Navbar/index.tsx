"use client";

import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logo from "@/assets/logo.png";
import Image from "next/image";
import Link from "next/link";
import { DESKTOP_NAVIGATION_ITEMS } from "./Navbar.constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="max-w-7xl h-[96px] mx-auto px-4 py-3 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center">
          <div className="flex items-center space-x-2">
              <Image src={logo} alt="HyperVent" width={160} height={160} />
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {DESKTOP_NAVIGATION_ITEMS.map((item) => (
            <div key={item.label}>
              {item.hasDropdown ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      className={`flex items-center space-x-1 px-3 py-2  font-medium rounded-md transition-colors ${
                        item.isActive
                          ? "text-primary"
                          : "text-gray-700 hover:text-gray-900"
                      }`}
                    >
                      <span className="text-sm">{item.label}</span>
                      <ChevronDown className="h-4 w-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    className="w-48 bg-white border border-gray-200 shadow-lg rounded-md"
                  >
                    <DropdownMenuItem className="hover:bg-gray-50 text-gray-900">
                      Spot Trading
                    </DropdownMenuItem>
                    <DropdownMenuItem className="hover:bg-gray-50 text-gray-900">
                      Futures Trading
                    </DropdownMenuItem>
                    <DropdownMenuItem className="hover:bg-gray-50 text-gray-900">
                      Options Trading
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <a
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium ${
                    item.isActive
                      ? "text-primary"
                      : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  {item.label}
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="hidden md:block">
          <Button>
            Connect Wallet
          </Button>
        </div>
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-10">
                <Menu className="size-8 text-black" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 !bg-white">
              <SheetHeader className="border-b">
                <SheetTitle className="flex items-center justify-between w-full !text-gray-900">
                 <Link href="/">
                 <Image src={logo} alt="HyperVent" width={160} height={160} />
                 </Link>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="h-8 w-8"
                  >
                    <X className="size-8 text-black" />
                  </Button>
                </SheetTitle>
              </SheetHeader>

              <div className="mt-8 space-y-1">
                <div className="space-y-1">
                  <div className="flex items-center text-orange-500 text-sm font-medium px-3 py-2">
                    Trade
                    <ChevronDown className="h-4 w-4 ml-auto" />
                  </div>
                  <div className="ml-5 space-y-1">
                    <Link href="#" className="flex items-center text-orange-500 text-sm px-3 py-1 border-l-2 border-orange-500">
                      Perp
                    </Link>
                    <Link href="#" className="text-sm px-3 py-2 text-gray-700">
                      Swap
                    </Link>
                  </div>
                </div>
<div className="flex flex-col">

                <Link href="#" className="text-sm px-3 py-2 text-gray-700">
                  Token Factory
                </Link>
                <Link href="#" className="text-sm px-3 py-2 text-gray-700">
                  Launchpad
                </Link>
                <Link href="#" className="text-sm px-3 py-2 text-gray-700">
                  Referral Program
                </Link>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center text-orange-500 text-sm font-medium px-3 py-2">
                    Dashboard
                    <ChevronDown className="h-4 w-4 ml-auto" />
                  </div>
                  <div className="ml-5 space-y-1 flex flex-col">
                    <Link href="#" className="flex items-center text-orange-500 text-sm px-3 py-1 border-l-2 border-orange-500">
                      My Tokens
                    </Link>
                    <Link href="#" className="text-sm px-3 py-2 text-gray-700">
                      Liquidity Manager
                    </Link>
                    <Link href="#" className="text-sm px-3 py-2 text-gray-700">
                      Token Manager
                    </Link>
                    <Link href="#" className="text-sm px-3 py-2 text-gray-700">
                      Launchpad Manager
                    </Link>
                  </div>
                </div>
             
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};
