"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, ChevronRight, Info, Zap, Rocket, X } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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

const networks = [
  { value: "keeta", label: "Keeta (default)", icon: "🧠" },
  { value: "base", label: "Base", icon: "🔵" },
  { value: "bsc", label: "BSC", icon: "💎" },
  { value: "ethereum", label: "Ethereum", icon: "🔷" },
  { value: "polygon", label: "Polygon", icon: "🟣" },
  { value: "solana", label: "Solana", icon: "🔹" },
];

const TokenFactory = () => {
  const [showOptionalConfig, setShowOptionalConfig] = useState(false);
  const [tokenImage, setTokenImage] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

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
      revokeOwnership: false,
      revokeMint: false,
      transferOwnershipAddress: "",
      blacklistAddresses: false,
      freezeUnfreeze: false,
    },
  });

  useEffect(() => {
    setIsClient(true);
  }, []);

  const onSubmit = (data: TokenFactoryFormData) => {
    console.log(data);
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
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Token Factory</h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card className="bg-white border border-gray-200">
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
                    <p className="text-gray-600 mb-6">Fill in the details to create your token.</p>
                    
                    <div className="space-y-6">
                      <FormField
                        control={form.control}
                        name="network"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Network Selection</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a network" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {networks.map((network) => (
                                  <SelectItem key={network.value} value={network.value}>
                                    <div className="flex items-center space-x-2">
                                      <span>{network.icon}</span>
                                      <span>{network.label}</span>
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
                        <FormLabel>Token Image</FormLabel>
                        <div className="flex items-center space-x-4">
                          <div className="relative w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                            {tokenImage ? (
                              <>
                                <Image src={tokenImage} alt="Token" width={64} height={64} className="object-contain" />
                                <button
                                  type="button"
                                  onClick={removeImage}
                                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </>
                            ) : (
                              <div className="text-center">
                                <div className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center mb-1">
                                  <span className="text-2xl">🐔</span>
                                </div>
                                <div className="text-xs font-bold text-red-600">CHICKAWAGGA</div>
                              </div>
                            )}
                          </div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="token-image"
                          />
                          <label htmlFor="token-image" className="cursor-pointer">
                            <Button type="button" variant="outline">
                              Upload Image
                            </Button>
                          </label>
                        </div>
                      </div>

                      <FormField
                        control={form.control}
                        name="tokenName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Token Name (Max 30)*</FormLabel>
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
                            <FormLabel>Symbol (Max 10)*</FormLabel>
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

                      <FormField
                        control={form.control}
                        name="tokenSupply"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Token Supply</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter token supply" 
                                {...field}
                                onChange={(e) => field.onChange(e.target.value.replace(/[^0-9]/g, ""))}
                              />
                            </FormControl>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Info className="w-4 h-4" />
                              <span>The initial number of available tokens that will be created in your wallet</span>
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
                            <FormLabel>Decimals (default 18; optional override)</FormLabel>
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
                            <FormLabel>Address of owner (default 18; optional override)</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter owner address" 
                                {...field}
                                disabled
                              />
                            </FormControl>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Info className="w-4 h-4" />
                              <span>This address will become the owner of the contract with the option to transfer ownership</span>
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
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">Optional Configurations</h2>
                    <p className="text-gray-600 mb-4">Extra tools to tailor your token setup.</p>
                    
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="tax-settings">
                        <div className="flex items-center justify-between">
                          <AccordionTrigger className="flex-1">
                            Tax Transaction Settings
                          </AccordionTrigger>
                          <FormField
                            control={form.control}
                            name="taxTransactionEnabled"
                            render={({ field }) => (
                              <FormControl>
                                <Switch
                                  checked={field.value}
                                  onCheckedChange={field.onChange}
                                />
                              </FormControl>
                            )}
                          />
                        </div>
                        <AccordionContent>
                          <p className="text-sm text-gray-600">Transaction taxes will be automatically sent to the specified wallet address.</p>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="ownership-controls">
                        <AccordionTrigger>Ownership Controls</AccordionTrigger>
                        <AccordionContent className="space-y-4">
                          <FormField
                            control={form.control}
                            name="revokeOwnership"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel>Revoke Ownership</FormLabel>
                                  <FormDescription>
                                    Renouncing ownership means you will not be able to modify the token metadata. It indeed makes investors feel more secure.
                                  </FormDescription>
                                </div>
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="revokeMint"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel>Revoke Mint</FormLabel>
                                  <FormDescription>
                                    Relinquishing minting rights is essential for investor security and token success, preventing further token supply.
                                  </FormDescription>
                                </div>
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="transferOwnershipAddress"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Transfer Ownership (Optional)</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder="Enter address" 
                                    {...field}
                                  />
                                </FormControl>
                                <div className="flex items-center space-x-2 text-sm text-gray-600">
                                  <Info className="w-4 h-4" />
                                  <span>This address will become the owner of the contract with the option to transfer ownership</span>
                                </div>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="security-controls">
                        <AccordionTrigger>Security Controls</AccordionTrigger>
                        <AccordionContent className="space-y-4">
                          <FormField
                            control={form.control}
                            name="blacklistAddresses"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel>Blacklist Addresses</FormLabel>
                                </div>
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="freezeUnfreeze"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel>Freeze / Unfreeze</FormLabel>
                                </div>
                              </FormItem>
                            )}
                          />
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">Launch Options - (Optional)</h2>
                    <p className="text-gray-600 mb-6">Choose where and how your token goes live—enable any option below to unlock its setup.</p>
                    
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3 flex-1">
                          <Zap className="w-5 h-5 text-yellow-500" />
                          <div>
                            <p className="font-medium">List on HyperVent Swap</p>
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
                        <div className="flex items-center space-x-3 flex-1">
                          <Rocket className="w-5 h-5 text-blue-500" />
                          <div>
                            <p className="font-medium">Raise on Launchpad</p>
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

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <span className="font-medium">HVN Points (Receivable)</span>
                        <Badge variant="secondary">300 Points</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  <Button 
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white py-4 text-lg font-semibold"
                  >
                    Create Token
                  </Button>
                  <p className="text-center text-gray-600">Service fee: 100 KTA</p>
                </div>
              </div>

              <div className="lg:col-span-1">
                <Card className="bg-white border border-gray-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">TOKEN PREVIEW</h3>
                    
                    <div className="text-center space-y-4">
                      <div className="w-24 h-24 mx-auto border-2 border-gray-200 rounded-lg flex items-center justify-center bg-gray-50">
                        {tokenImage ? (
                          <Image src={tokenImage} alt="Token" width={96} height={96} className="object-contain" />
                        ) : (
                          <div className="text-center">
                            <div className="w-16 h-16 bg-yellow-400 rounded-lg flex items-center justify-center mb-1">
                              <span className="text-3xl">🐔</span>
                            </div>
                            <div className="text-sm font-bold text-red-600">CHICKAWAGGA</div>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-semibold text-gray-900">
                          {form.watch("tokenName")} ({form.watch("symbol")})
                        </h4>
                        <p className="text-gray-600">
                          {Number(form.watch("tokenSupply")).toLocaleString()} {form.watch("symbol")}
                        </p>
                      </div>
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
