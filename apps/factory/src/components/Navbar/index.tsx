"use client";

import { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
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

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: "Trade",
      href: "/trade",
      hasDropdown: true,
    },
    {
      label: "Token Factory",
      href: "/token-factory",
      isActive: true,
    },
    {
      label: "Launchpad",
      href: "/launchpad",
    },
    {
      label: "Referral Program",
      href: "/referrals",
    },
    {
      label: "Whitepaper",
      href: "/whitepaper",
    },
  ];

  return (
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        {/* Logo */}
        <div className="flex items-center">
          <div className="flex items-center space-x-2">
            {/* Logo diamonds */}
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-700 transform rotate-45"></div>
              <div className="w-2 h-2 bg-gray-700 transform rotate-45"></div>
              <div className="w-2 h-2 bg-gray-700 transform rotate-45"></div>
            </div>
            <span className="text-xl font-bold text-gray-700">HyperVent</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navigationItems.map((item) => (
            <div key={item.label}>
              {item.hasDropdown ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      className={`flex items-center space-x-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                        item.isActive
                          ? "text-primary"
                          : "text-gray-700 hover:text-gray-900"
                      }`}
                    >
                      <span>{item.label}</span>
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

        {/* Desktop Connect Wallet Button */}
        
        <div className="hidden md:block">
          <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg">
            Connect Wallet
          </Button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 !bg-gray-50">
              <SheetHeader>
                <SheetTitle className="flex items-center space-x-2 !text-gray-900">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-700 transform rotate-45"></div>
                    <div className="w-2 h-2 bg-gray-700 transform rotate-45"></div>
                    <div className="w-2 h-2 bg-gray-700 transform rotate-45"></div>
                  </div>
                  <span className="text-xl font-bold text-gray-700">
                    HyperVent
                  </span>
                </SheetTitle>
              </SheetHeader>

              <div className="mt-8 space-y-4">
                {navigationItems.map((item) => (
                  <div key={item.label}>
                    {item.hasDropdown ? (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button
                            className={`w-full justify-between text-left px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                              item.isActive
                                ? "text-primary"
                                : "text-gray-700"
                            } !text-gray-900`}
                          >
                            <span>{item.label}</span>
                            <ChevronDown className="h-4 w-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="start"
                          className="w-full bg-white border border-gray-200 shadow-lg rounded-md"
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
                        className={`block px-3 py-2 text-sm font-medium ${
                          item.isActive ? "text-primary" : "text-gray-700"
                        } !text-gray-900`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </a>
                    )}
                  </div>
                ))}

                <div className="pt-4 border-t border-gray-200">
                  <Button
                    variant="default"
                  >
                    Connect Wallet
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};
