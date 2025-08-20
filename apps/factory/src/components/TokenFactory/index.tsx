"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Info, Zap, Rocket, X, UploadCloud, ChevronDown } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { tokenFactorySchema, type TokenFactoryFormData } from "@/schemas/token-factory";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const networks = [
  { value: "keeta", label: "Keeta (default)", icon: "🧠" },
  { value: "base", label: "Base", icon: "🔵" },
  { value: "bsc", label: "BSC", icon: "💎" },
  { value: "ethereum", label: "Ethereum", icon: "🔷" },
  { value: "polygon", label: "Polygon", icon: "🟣" },
  { value: "solana", label: "Solana", icon: "🔹" },
];

const TokenFactory = () => {
  const [tokenImage, setTokenImage] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [optionalOpen, setOptionalOpen] = useState<string | undefined>("optional-config");
  const router = useRouter();
  const form = useForm<TokenFactoryFormData>({
    resolver: zodResolver(tokenFactorySchema),
    defaultValues: {
      network: "keeta",
      tokenName: "Chickawagga",
      symbol: "CHK",
      tokenSupply: "1000000",
      decimals: "18",
      ownerAddress: "0x4F1a30EA3dD6C8525bd03983a6D52C78dC768476",
      listOnSwap: false,
      raiseOnLaunchpad: false,
      taxTransactionEnabled: false,
      buyTaxPercentage: "0",
      sellTaxPercentage: "0", 
      transferTaxPercentage: "0",
      taxWallets: [{ address: "", selectedTypes: [] }],
      revokeOwnership: false,
      revokeFreeze: false,
      revokeMint: false,
      transferOwnershipAddress: "",
      blacklistAddresses: false,
      freezeUnfreeze: false,
      liquidityLockProof: "",
    },
  });

  useEffect(() => {
    setIsClient(true);
  }, []);

  const onSubmit = (data: TokenFactoryFormData) => {
    console.log(data);
    
    // Check if any security controls are enabled
    const hasSecurityControls = data.blacklistAddresses || data.freezeUnfreeze || data.revokeOwnership || data.revokeMint || data.revokeFreeze;
    
    if (hasSecurityControls) {
      // Show success toast
      toast.success("Token Created Successfully", {
        description: `You've successfully created ${data.tokenName || 'your token'}`,
      });
      // Navigate to create liquidity pool page
      router.push('/create-liquidity');
    } else {
      // Show success toast
      toast.success("Token Created Successfully", {
        description: `You've successfully created ${data.tokenName || 'your token'}`,
      });
      // Navigate to token details page
      router.push('/token-details');
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setTokenImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setTokenImage(null);
  };

  if (!isClient) {
    return (
      <div className="lg:p-6 p-2">
        <div className="lg:max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Token Factory</h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card className=" border border-gray-200">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Token Information</h2>
                  <p className="text-gray-600 mb-6">Fill in the details to create your token.</p>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Network Selection</div>
                      <div className="h-10 bg-gray-100 rounded-md"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Token Image</div>
                      <div className="h-20 bg-gray-100 rounded-md"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Token Name (Max 30)*</div>
                      <div className="h-10 bg-gray-100 rounded-md"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Symbol (Max 10)*</div>
                      <div className="h-10 bg-gray-100 rounded-md"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Token Supply</div>
                      <div className="h-10 bg-gray-100 rounded-md"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Decimals (default 18; optional override)</div>
                      <div className="h-10 bg-gray-100 rounded-md"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Address of owner (default 18; optional override)</div>
                      <div className="h-10 bg-gray-100 rounded-md"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-1">
              <Card className="bg-white border border-gray-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">TOKEN PREVIEW</h3>
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 mx-auto bg-gray-100 rounded-lg"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-100 rounded"></div>
                      <div className="h-4 bg-gray-100 rounded w-3/4 mx-auto"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Token Factory</h1>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <Card className="bg-white border border-gray-200">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">Token Information</h2>
                    <p className="text-gray-600 lg:text-xl text-sm mb-6">Fill in the details to create your token.</p>
                    
                    <div className="space-y-6">
                      <FormField
                        control={form.control}
                        name="network"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-black font-medium">Network Selection</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="w-full bg-white text-black border-gray-300 hover:border-gray-400 focus:border-blue-500">
                                  <SelectValue placeholder="Select a network" className="text-black" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="bg-white border border-gray-300 shadow-lg">
                                {networks.map((network) => (
                                  <SelectItem 
                                    key={network.value} 
                                    value={network.value}
                                    className="text-black hover:bg-gray-100 focus:bg-gray-100"
                                  >
                                    <div className="flex items-center space-x-2">
                                      <span>{network.icon}</span>
                                      <span className="text-black">{network.label}</span>
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="space-y-2">
                        <FormLabel className="text-sm lg:text-base">Token Image</FormLabel>
                        <div className="flex items-start gap-4">
                          {/* Upload area: small square like Figma */}
                          {tokenImage ? (
                            <div className="relative inline-flex items-center justify-center rounded-xl border border-gray-300 bg-gray-50 p-4">
                              <Image src={tokenImage} alt="Token" width={112} height={112} className="object-contain rounded-md" />
                              <button
                                type="button"
                                onClick={removeImage}
                                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <label htmlFor="token-image" className="block cursor-pointer">
                              <div className="w-full max-w-[220px] h-[220px] sm:max-w-[240px] sm:h-[240px] rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-4 flex flex-col items-center justify-center text-center">
                                <UploadCloud className="w-7 h-7 text-gray-500" />
                                <p className="mt-3 text-sm font-medium text-gray-900">Choose a file or drag & drop it here.</p>
                                <p className="text-xs text-gray-500">JPEG, PNG formats, up to 5 MB.</p>
                                <span className="mt-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700">Browse File</span>
                              </div>
                            </label>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="token-image"
                          />
                        </div>
                      </div>
                      {/* <div className="grid grid-cols-2 gap-2"> */}
                      <FormField
                        control={form.control}
                        name="tokenName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm lg:text-base">Token Name (Max 30)*</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter token name" 
                                {...field}
                                onChange={(e) => field.onChange(e.target.value.trim())}
                                />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                        />

                      <FormField
                        control={form.control}
                        name="symbol"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm lg:text-base">Symbol (Max 10)*</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter symbol" 
                                {...field}
                                onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                                />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                        />
                        {/* </div> */}

                      <FormField
                        control={form.control}
                        name="tokenSupply"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm lg:text-base">Token Supply</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter token supply"
                                {...field}
                                onChange={(e) => field.onChange(e.target.value.replace(/\D/g, ""))}
                              />
                            </FormControl>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Info className="w-4 h-4" />
                              <span className="text-xs">The initial number of available tokens that will be created in your wallet</span>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="decimals"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm lg:text-base">Decimals (default 18; optional override)</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="18" 
                                {...field}
                                disabled
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="ownerAddress"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm lg:text-base">Address of owner (default 18; optional override)</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter owner address" 
                                {...field}
                                disabled
                              />
                            </FormControl>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Info className="w-4 h-4" />
                              <span className="text-xs">This address will become the owner of the contract with the option to transfer ownership</span>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200">
                  <CardContent className="p-6">
                    <Accordion
                      type="single"
                      collapsible
                      value={optionalOpen}
                      onValueChange={setOptionalOpen}
                      className="w-full"
                    >
                      <AccordionItem value="optional-config">
                        <AccordionTrigger className="p-0 [&>svg]:hidden">
                          <div className="flex w-full items-center justify-between">
                            <div>
                              <h2 className="text-xl font-semibold text-black">Optional Configurations</h2>
                              <p className="text-black text-sm">Extra tools to tailor your token setup.</p>
                            </div>
                            <ChevronDown 
                              className={`h-4 w-4 text-black transition-transform duration-200 ${
                                optionalOpen === "optional-config" ? "rotate-180" : ""
                              }`}
                            />
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="p-0">
                          <div className="mt-1" />
                          
                          <div className="mt-6 space-y-6">
                            {/* Tax Transaction Settings */}
                            <FormField
                              control={form.control}
                              name="taxTransactionEnabled"
                              render={({ field }) => (
                                <FormItem>
                                  <div className="flex items-center justify-between space-x-4">
                                  <FormControl>
                                      <Switch
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                      />
                                    </FormControl>
                                    <div className="flex-1">
                                      <FormLabel className="text-base font-medium text-black">
                                        Tax Transaction Settings
                                      </FormLabel>
                                      <FormDescription className="text-sm text-gray-600 mt-1">
                                        Transaction taxes will be automatically sent to the specified wallet address.
                                      </FormDescription>
                                    </div>
                                    
                                  </div>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            {/* Tax Configuration - Only show when toggle is enabled */}
                            {form.watch("taxTransactionEnabled") && (
                              <div className="space-y-2">
                                {/* Tax Percentage Inputs */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  <FormField
                                    control={form.control}
                                    name="buyTaxPercentage"
                                    render={({ field }) => (
                                      <FormItem>
                                        <FormLabel className="text-sm font-medium text-black">
                                          Buy Tax% (0-10)
                                        </FormLabel>
                                        <FormControl>
                                          <Input
                                            {...field}
                                            type="number"
                                            min="0"
                                            max="10"
                                            className=""
                                          />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                                  
                                  <FormField
                                    control={form.control}
                                    name="sellTaxPercentage"
                                    render={({ field }) => (
                                      <FormItem>
                                        <FormLabel className="text-sm font-medium text-black">
                                          Sell Tax% (0-10)
                                        </FormLabel>
                                        <FormControl>
                                          <Input
                                            {...field}
                                            type="number"
                                            min="0"
                                            max="10"
                                            className=""
                                          />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                                  
                                  <FormField
                                    control={form.control}
                                    name="transferTaxPercentage"
                                    render={({ field }) => (
                                      <FormItem>
                                        <FormLabel className="text-sm font-medium text-black">
                                          Transfer Tax% (0-10)
                                        </FormLabel>
                                        <FormControl>
                                          <Input
                                            {...field}
                                            type="number"
                                            min="0"
                                            max="10"
                                            className=""
                                          />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                                </div>

                                {/* Tax Wallets Section */}
                                <div className="space-y-4">
                                  {form.watch("taxWallets")?.map((wallet, index) => (
                                    <div key={index} className="space-y-3">
                                      <FormLabel className="text-sm font-medium text-black">
                                        Tax Wallet {(form.watch("taxWallets")?.length || 0) > 1 ? `${index + 1}` : ''}
                                      </FormLabel>
                                      
                                      <div className="flex items-center space-x-2">
                                        <FormField
                                          control={form.control}
                                          name={`taxWallets.${index}.address`}
                                          render={({ field }) => (
                                            <FormItem className="flex-1">
                                              <FormControl>
                                                <Input
                                                  placeholder="0x4F1a30EA3dD6C8525bd03983a6D52C78dC768476"
                                                  {...field}
                                                  className="text-sm"
                                                />
                                              </FormControl>
                                              <FormMessage />
                                            </FormItem>
                                          )}
                                        />
                                        
                                        <Select
                                          value=""
                                          onValueChange={(value) => {
                                            const currentWallets = form.getValues("taxWallets") || [];
                                            const currentWallet = currentWallets[index];
                                            const taxType = value as "buy" | "sell" | "transfer";
                                            
                                            if (currentWallet && !currentWallet.selectedTypes.includes(taxType)) {
                                              const updatedWallets = [...currentWallets];
                                              updatedWallets[index] = {
                                                ...currentWallet,
                                                selectedTypes: [...currentWallet.selectedTypes, taxType]
                                              };
                                              form.setValue("taxWallets", updatedWallets);
                                            }
                                          }}
                                        >
                                          <SelectTrigger className="w-32 bg-white text-black border-gray-300 hover:border-gray-400 focus:border-blue-500">
                                            <SelectValue 
                                              placeholder={
                                                wallet.selectedTypes?.length > 0 
                                                  ? `${wallet.selectedTypes.length} selected`
                                                  : "Select"
                                              }
                                              className="text-black"
                                            />
                                          </SelectTrigger>
                                          <SelectContent className="bg-white border border-gray-300 shadow-lg">
                                            <SelectItem 
                                              value="buy" 
                                              disabled={wallet.selectedTypes?.includes("buy")}
                                              className="text-black hover:bg-gray-100 focus:bg-gray-100"
                                            >
                                              <div className="flex items-center space-x-2">
                                                <span className="text-black">Buy Tax</span>
                                                {wallet.selectedTypes?.includes("buy") && (
                                                  <span className="text-xs text-green-600">✓</span>
                                                )}
                                              </div>
                                            </SelectItem>
                                            <SelectItem 
                                              value="sell"
                                              disabled={wallet.selectedTypes?.includes("sell")}
                                              className="text-black hover:bg-gray-100 focus:bg-gray-100"
                                            >
                                              <div className="flex items-center space-x-2">
                                                <span className="text-black">Sell Tax</span>
                                                {wallet.selectedTypes?.includes("sell") && (
                                                  <span className="text-xs text-green-600">✓</span>
                                                )}
                                              </div>
                                            </SelectItem>
                                            <SelectItem 
                                              value="transfer"
                                              disabled={wallet.selectedTypes?.includes("transfer")}
                                              className="text-black hover:bg-gray-100 focus:bg-gray-100"
                                            >
                                              <div className="flex items-center space-x-2">
                                                <span className="text-black">Transfer Tax</span>
                                                {wallet.selectedTypes?.includes("transfer") && (
                                                  <span className="text-xs text-green-600">✓</span>
                                                )}
                                              </div>
                                            </SelectItem>
                                          </SelectContent>
                                        </Select>
                                      </div>
                                      
                                      {/* Tax Wallet Info */}
                                      <div className="flex items-start space-x-2 text-sm text-gray-600">
                                        <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                        <span>Transaction taxes will be automatically sent to this specified wallet address.</span>
                                      </div>
                                      
                                      {/* Selected Tax Type Tags */}
                                      {wallet.selectedTypes && wallet.selectedTypes.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                          {wallet.selectedTypes.map((taxType) => (
                                            <span
                                              key={taxType}
                                              className="inline-flex items-center px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded"
                                            >
                                              {taxType === "buy" && "Buy Tax"}
                                              {taxType === "sell" && "Sell Tax"}
                                              {taxType === "transfer" && "Transfer Tax"}
                                              <button
                                                type="button"
                                                className="ml-1 hover:text-blue-600"
                                                onClick={() => {
                                                  const currentWallets = form.getValues("taxWallets") || [];
                                                  const updatedWallets = [...currentWallets];
                                                  updatedWallets[index] = {
                                                    ...updatedWallets[index],
                                                    selectedTypes: updatedWallets[index].selectedTypes.filter(
                                                      (type) => type !== taxType
                                                    )
                                                  };
                                                  form.setValue("taxWallets", updatedWallets);
                                                }}
                                              >
                                                <X className="w-3 h-3 cursor-pointer" />
                                              </button>
                                            </span>
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                  
                                  {/* Add tax Wallets button */}
                                  <button
                                    type="button"
                                    className="flex items-center space-x-2 text-sm text-gray-500 hover:text-gray-700"
                                    onClick={() => {
                                      const currentWallets = form.getValues("taxWallets") || [];
                                      form.setValue("taxWallets", [...currentWallets, { address: "", selectedTypes: [] }]);
                                    }}
                                  >
                                    <span className="w-4 h-4 border border-gray-300 rounded flex items-center justify-center text-xs">+</span>
                                    <span>Add tax Wallets</span>
                                  </button>
                                </div>
                              </div>
                            )}

                            {/* Authorities */}
                            <div className="space-y-4">
                              <h3 className="font-semibold text-black">Authorities</h3>
                              
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <FormField
                                  control={form.control}
                                  name="revokeOwnership"
                                  render={({ field }) => (
                                    <FormItem className="space-y-3">
                                      <div className="flex items-center space-x-3">
                                        <FormControl>
                                          <Checkbox
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                          />
                                        </FormControl>
                                        <FormLabel className="text-base font-medium text-black leading-none">
                                          Revoke Ownership
                                        </FormLabel>
                                  </div>
                                      <FormDescription className="text-sm text-gray-600">
                                        Renouncing ownership locks the token metadata, boosting investor confidence.
                                      </FormDescription>
                                    </FormItem>
                                  )}
                                />
                                
                                <FormField
                                  control={form.control}
                                  name="revokeFreeze"
                                  render={({ field }) => (
                                    <FormItem className="space-y-3">
                                      <div className="flex items-center space-x-3">
                                        <FormControl>
                                          <Checkbox
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                          />
                                        </FormControl>
                                        <FormLabel className="text-base font-medium text-black leading-none">
                                          Revoke Freeze
                                        </FormLabel>
                                </div>
                                      <FormDescription className="text-sm text-gray-600">
                                        Revoking Freeze Authority ends control over account actions; enhancing security.
                                      </FormDescription>
                                    </FormItem>
                                  )}
                                />
                                
                                <FormField
                                  control={form.control}
                                  name="revokeMint"
                                  render={({ field }) => (
                                    <FormItem className="space-y-3">
                                      <div className="flex items-center space-x-3">
                                        <FormControl>
                                          <Checkbox
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                          />
                                        </FormControl>
                                        <FormLabel className="text-base font-medium text-black leading-none">
                                          Revoke Mint
                                        </FormLabel>
                                  </div>
                                      <FormDescription className="text-sm text-gray-600">
                                        Relinquishing minting rights secures investors by capping token supply.
                                      </FormDescription>
                                    </FormItem>
                                  )}
                                />
                              </div>

                              {/* Transfer Ownership - Only show when Revoke Ownership is NOT checked */}
                              {!form.watch("revokeOwnership") && (
                                <FormField
                                control={form.control}
                                name="transferOwnershipAddress"
                                render={({ field }) => (
                                  <FormItem className="mt-6">
                                    <FormLabel className="text-base font-medium text-black">
                                      Transfer Ownership <span className="text-gray-500 font-normal">(Optional)</span>
                                    </FormLabel>
                                    <FormControl>
                                <Input 
                                  placeholder="0x4F1a30EA3bD6C8525bd3983a6D52C78dC768476" 
                                  className="text-black"
                                        {...field}
                                      />
                                    </FormControl>
                                    <FormDescription className="flex items-center space-x-2 text-sm text-gray-600">
                                      <Info className="w-4 h-4" />
                                      <span>This address will become the owner of the contract with the option to transfer ownership</span>
                                    </FormDescription>
                                    <FormMessage />
                                  </FormItem>
                                )}
                                />
                              )}
                            </div>

                            {/* Security Controls */}
                            <div className="space-y-4">
                              <h3 className="font-semibold text-black">Security Controls</h3>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                  control={form.control}
                                  name="blacklistAddresses"
                                  render={({ field }) => (
                                    <FormItem className="flex items-center lg:space-x-0 space-x-3">
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value}
                                          onCheckedChange={field.onChange}
                                        />
                                      </FormControl>
                                      <FormLabel className="text-base font-medium text-black leading-none">
                                        Blacklist Addresses
                                      </FormLabel>
                                    </FormItem>
                                  )}
                                />
                                
                                <FormField
                                  control={form.control}
                                  name="freezeUnfreeze"
                                  render={({ field }) => (
                                    <FormItem className="flex items-center lg:space-x-0 space-x-3">
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value}
                                          onCheckedChange={field.onChange}
                                        />
                                      </FormControl>
                                      <FormLabel className="text-base font-medium text-black leading-none">
                                        Freeze / Unfreeze
                                      </FormLabel>
                                    </FormItem>
                                  )}
                                />
                              </div>
                              
                              {/* Conditional Liquidity Lock Proof Input */}
                              {(form.watch("blacklistAddresses") || form.watch("freezeUnfreeze")) && (
                                <FormField
                                  control={form.control}
                                  name="liquidityLockProof"
                                  render={({ field }) => (
                                    <FormItem className="mt-4">
                                      <FormLabel className="text-base font-medium text-black">
                                        Liquidity Lock Proof <span className="text-gray-500 font-normal">(optional)</span>
                                      </FormLabel>
                                      <FormControl>
                                        <Input 
                                          placeholder="paste external locker url e.g https://team.finance/unicrypt..." 
                                          className="text-gray-800 outline-none placeholder:text-gray-500"
                                          {...field}
                                        />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                              )}
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">Launch Options - (Optional)</h2>
                    <p className="text-gray-600 mb-6">Choose where and how your token goes live—enable any option below to unlock its setup.</p>
                    
                    <div className="lg:space-y-2 space-y-1 grid grid-cols-1 lg:grid-cols-2 gap-2">
                      <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3 flex-1">
                          <Zap className="w-5 h-5 text-yellow-500" />
                          <div>
                            <p className="font-medium text-gray-600">List on HyperVent Swap</p>
                            <p className="text-sm text-gray-600">Enable instant trading by listing your token on HyperVent Swap</p>
                          </div>
                        </div>
                        <FormField
                          control={form.control}
                          name="listOnSwap"
                          render={({ field }) => (
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={(checked) => {
                                  field.onChange(checked);
                                  if (checked) {
                                    form.setValue("raiseOnLaunchpad", false);
                                  }
                                }}
                              />
                            </FormControl>
                          )}
                        />
                      </div>

                      <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3  flex-1">
                          <Rocket className="w-5 h-5 text-blue-500" />
                          <div>
                            <p className="font-medium text-gray-600">Raise on Launchpad</p>
                            <p className="text-sm text-gray-600">Choose Speed Launch or Raise, with flexible tokenomics settings</p>
                          </div>
                        </div>
                        <FormField
                          control={form.control}
                          name="raiseOnLaunchpad"
                          render={({ field }) => (
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={(checked) => {
                                  field.onChange(checked);
                                  if (checked) {
                                    form.setValue("listOnSwap", false);
                                  }
                                }}
                              />
                            </FormControl>
                          )}
                        />
                      </div>

                    </div>
                      <div className="flex items-center justify-between bg-[#F1EBEB] p-2 border border-gray-200 rounded-lg mt-2">
                        <span className="font-medium text-gray-600"><span className="font-semibold">HVN Points</span> (Receivable)</span>
                        <span className="font-medium text-gray-600">300 Points</span>
                      </div>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  <Button 
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-black py-4 text-lg font-semibold"
                  >
                    Create Token
                  </Button>
                  <div className="flex items-center justify-center">
                    <p className="text-center bg-gray-200 p-1 rounded-md text-gray-600"><span className="font-semibold">Service fee:</span> 100 KTA</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                <Card className="bg-white border border-gray-200">
                  <CardContent className="p-2">
                    <h3 className="text-lg font-semibold text-gray-600 mb-2">TOKEN PREVIEW</h3>
                    
                    <div className="text-center space-y-2">
                      <div className="w-40 h-40 sm:w-48 sm:h-48 mx-auto border-2 border-gray-200 rounded-lg flex items-center justify-center bg-[#F1EBEB]">
                        {tokenImage ? (
                          <Image src={tokenImage} alt="Token" width={160} height={160} className="object-contain" />
                        ) : (
                          <div className="text-center">
                            <div className="text-xs sm:text-sm text-gray-500"></div>
                          </div>
                        )}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-500">A preview of what the coin will look like</div>

                      {/* <div className="space-y-2">
                        <h4 className="font-semibold text-gray-900">
                          {form.watch("tokenName")} ({form.watch("symbol")})
                        </h4>
                        <p className="text-gray-600">
                          {Number(form.watch("tokenSupply")).toLocaleString()} {form.watch("symbol")}
                        </p>
                      </div> */}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default TokenFactory;
