'use client'
import React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const BurnTokens = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Burn Tokens</CardTitle>
        <p className="text-sm text-gray-600">
          Decrease supply of your ERC20 token on Ethereum network
        </p>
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

        {/* Token Address */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Token Address <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center gap-2">
            <Input 
              value="0x09b3f013564fd8316154b36f1fa90aff20ae20cf"
              className="font-mono"
              readOnly
            />
            <div className="px-3 py-2 bg-gray-100 rounded-md text-sm font-medium text-gray-700">
              CHK
            </div>
          </div>
        </div>

        {/* Burn Amount */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            How many tokens you want to burn <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center gap-2">
            <Input 
              value="1,000,000"
              className="font-mono"
              placeholder="Enter amount to burn"
            />
            <div className="px-3 py-2 bg-gray-100 rounded-md text-sm font-medium text-gray-700">
              CHK
            </div>
          </div>
        </div>

        {/* Action Button */}
        <Button className="w-full bg-red-500 hover:bg-red-600 h-12 text-lg">
          Burn CHK
        </Button>
      </CardContent>
    </Card>
  )
}

export default BurnTokens
