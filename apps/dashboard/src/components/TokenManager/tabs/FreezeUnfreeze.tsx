'use client'
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { FileText } from 'lucide-react'

const FreezeUnfreeze = () => {
  const [action, setAction] = useState('unfreeze')

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Freeze / Unfreeze</CardTitle>
        <p className="text-sm text-gray-600">
          Maintain security by freezing suspicious addresses or restoring trusted ones.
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
                  <div className="w-4 h-4 bg-gray-800 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">K</span>
                  </div>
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
              <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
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

        {/* Action Selection */}
        <div className="space-y-4">
          <label className="text-sm font-medium text-gray-700">Action Options</label>
          <RadioGroup value={action} onValueChange={setAction} className="space-y-4">
            <div className={`p-4 rounded-lg border-2 transition-colors ${
              action === 'freeze' ? 'border-orange-200 bg-orange-50' : 'border-gray-200'
            }`}>
              <div className="flex items-start space-x-3">
                <RadioGroupItem value="freeze" id="freeze" />
                <div className="flex-1">
                  <Label htmlFor="freeze" className="text-sm font-medium text-gray-900">
                    Freeze Token
                  </Label>
                  <p className="text-sm text-gray-600 mt-1">
                    Freezing will temporarily disable all transfers, swaps, and trading for this token across all wallets.
                  </p>
                </div>
              </div>
            </div>
            
            <div className={`p-4 rounded-lg border-2 transition-colors ${
              action === 'unfreeze' ? 'border-orange-200 bg-orange-50' : 'border-gray-200'
            }`}>
              <div className="flex items-start space-x-3">
                <RadioGroupItem value="unfreeze" id="unfreeze" />
                <div className="flex-1">
                  <Label htmlFor="unfreeze" className="text-sm font-medium text-gray-900">
                    Unfreeze Token
                  </Label>
                  <p className="text-sm text-gray-600 mt-1">
                    Unfreezing will restore full trading functionality, allowing all holders to send, receive, and swap this token again.
                  </p>
                </div>
              </div>
            </div>
          </RadioGroup>
        </div>

        {/* Action Button */}
        <Button className="w-full bg-orange-500 hover:bg-orange-600 h-12 text-lg">
          {action === 'freeze' ? 'Freeze Addresses' : 'Unfreeze Addresses'}
        </Button>
      </CardContent>
    </Card>
  )
}

export default FreezeUnfreeze
