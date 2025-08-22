'use client'
import React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, Info } from 'lucide-react'

const TransferOwnership = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Transfer Ownership</CardTitle>
        <p className="text-sm text-gray-600">
          Transfer full ownership of this token contract to another wallet address. Once confirmed You will no longer have control.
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
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                value="0x09b3f013564fd8316154b36f1fa90aff20ae20cf"
                className="font-mono pl-10"
                readOnly
              />
            </div>
            <div className="px-3 py-2 bg-gray-100 rounded-md text-sm font-medium text-gray-700">
              CHK
            </div>
          </div>
        </div>

        {/* Transfer Ownership Wallet */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Transfer Ownership Wallet
          </label>
          <Input 
            value="0x4F1a30EA3dD6C8525bd03983a6D52C78dC768476"
            className="font-mono"
            placeholder="Enter wallet address"
          />
          <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-md">
            <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-blue-800">
              This address will become the owner of the contract with the option to transfer ownership.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <Button className="w-full bg-red-500 hover:bg-red-600 h-12 text-lg">
          Transfer Ownership
        </Button>
      </CardContent>
    </Card>
  )
}

export default TransferOwnership
