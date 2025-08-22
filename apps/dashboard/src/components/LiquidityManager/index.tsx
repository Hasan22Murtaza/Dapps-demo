'use client'
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, X, Flame, Copy } from 'lucide-react'

const LiquidityManager = () => {
  const [selectedAction, setSelectedAction] = useState('add')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Liquidity Manager</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side - Pool Information */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Pool Information</CardTitle>
              <p className="text-sm text-gray-600">Manage your liquidity pool.</p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Network Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Network Selection</label>
                <Select defaultValue="keeta">
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="keeta">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                        Keeta (default)
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Liquidity Action Cards */}
              <div className="grid grid-cols-3 gap-4">
                <Card 
                  className={`cursor-pointer transition-all ${
                    selectedAction === 'add' ? 'ring-2 ring-orange-500 bg-orange-50' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedAction('add')}
                >
                  <CardContent className="p-4 text-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Plus className="w-6 h-6 text-orange-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Add Liquidity</h3>
                    <p className="text-sm text-gray-600">Deposit your tokens to fuel the pool.</p>
                    {selectedAction === 'add' && (
                      <div className="w-3 h-3 bg-orange-500 rounded-full mx-auto mt-3"></div>
                    )}
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all ${
                    selectedAction === 'remove' ? 'ring-2 ring-orange-500 bg-orange-50' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedAction('remove')}
                >
                  <CardContent className="p-4 text-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <X className="w-6 h-6 text-gray-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Remove Liquidity</h3>
                    <p className="text-sm text-gray-600">Withdraw your tokens and stop providing liquidity.</p>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all ${
                    selectedAction === 'burn' ? 'ring-2 ring-orange-500 bg-orange-50' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedAction('burn')}
                >
                  <CardContent className="p-4 text-center">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Flame className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Burn Liquidity</h3>
                    <p className="text-sm text-gray-600">Irrevocable (cant remove liquidity anymore).</p>
                  </CardContent>
                </Card>
              </div>

              {/* DEX Platform */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">DEX Platform</label>
                <Select defaultValue="hypervent">
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hypervent">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                        Hypervent (keeta483..)
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Select Pair */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Select Pair</label>
                <Select defaultValue="kta">
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kta">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                        KTA
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Pool Address */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Pool Address</label>
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-md border">
                  <span className="font-mono text-sm text-gray-700">0x4F1a30EA3dD6C8525bd03983a6D52C78dC768476</span>
                  <button className="text-gray-400 hover:text-gray-600">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Deposit Tokens */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Deposit Tokens</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Input 
                      value="1,000,000" 
                      className="text-right font-mono"
                    />
                    <div className="text-sm text-gray-600 text-center">CHK</div>
                  </div>
                  <div className="space-y-2">
                    <Input 
                      value="1,000,000" 
                      className="text-right font-mono"
                    />
                    <div className="text-sm text-gray-600 text-center">KTA</div>
                  </div>
                </div>
                <p className="text-xs text-gray-500">Specify the token amounts for your liquidity contribution.</p>
              </div>

              {/* Pool Information */}
              <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900">Pool Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Address:</span>
                    <div className="font-mono text-gray-900">0x0000000000000000000000000000000000000000</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Deposited HVN:</span>
                    <div className="text-gray-900">- HVN</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Deposited USDT:</span>
                    <div className="text-gray-900">- USDT</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Current price:</span>
                    <div className="text-gray-900">7.562641 USDT</div>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-600">HVN Points (Receivable):</span>
                    <div className="text-gray-900">300 Points</div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Button className="w-full bg-orange-500 hover:bg-orange-600 h-12 text-lg">
                Add Liquidity
              </Button>

              {/* Service Fee */}
              <p className="text-sm text-gray-600 text-center">Service fee: 100 KTA</p>
            </CardContent>
          </Card>
        </div>

        {/* Right Side - Token Preview */}
        <div className="lg:col-span-1">
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">TOKEN PREVIEW</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              {/* Token Image */}
              <div className="relative">
                <div className="w-48 h-48 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg mx-auto flex items-center justify-center relative overflow-hidden">
                  {/* Chicken image placeholder */}
                  <div className="text-center">
                    <div className="text-6xl mb-2">🐔</div>
                    <div className="text-2xl font-bold text-orange-800">CHICKAWAGGA!</div>
                  </div>
                  {/* Semi-transparent overlay */}
                  <div className="absolute top-0 left-0 w-16 h-full bg-white/20 transform -skew-x-12"></div>
                </div>
              </div>

              {/* Token Details */}
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-900">Chickawagga (CHK)</h3>
                <div className="text-2xl font-bold text-gray-700">1,000,000 CHK</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default LiquidityManager