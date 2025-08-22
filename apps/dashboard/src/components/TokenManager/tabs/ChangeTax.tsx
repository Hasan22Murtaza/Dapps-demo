'use client'
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { FileText, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const ChangeTax = () => {
  const [taxEnabled, setTaxEnabled] = useState(false)
  const [buyTax, setBuyTax] = useState('0')
  const [sellTax, setSellTax] = useState('0')
  const [transferTax, setTransferTax] = useState('0')
  const [taxWallet, setTaxWallet] = useState('0x4F1a30EA3dD6C8525bd03963e6052C78dC768476')
  const [allTax, setAllTax] = useState('all')

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Taxes Management</CardTitle>
        <p className="text-sm text-gray-600">
          Change taxes for your token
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

        {/* Tax Transaction Settings */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="tax-toggle" className="text-sm font-medium text-gray-700">
              Tax Transaction Settings
            </Label>
            <Switch
              id="tax-toggle"
              checked={taxEnabled}
              onCheckedChange={setTaxEnabled}
              className={`${taxEnabled ? 'bg-orange-500' : 'bg-red-500'}`}
            />
          </div>
          <p className="text-sm text-gray-600">
            Transaction taxes will be automatically sent to the specified wallet address.
          </p>
        </div>

        {/* Tax Percentages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Buy Tax% (0-10)</label>
            <Input 
              value={buyTax}
              onChange={(e) => setBuyTax(e.target.value)}
              type="number"
              min="0"
              max="10"
              className="text-center"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Sell Tax% (0-10)</label>
            <Input 
              value={sellTax}
              onChange={(e) => setSellTax(e.target.value)}
              type="number"
              min="0"
              max="10"
              className="text-center"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Transfer Tax% (0-10)</label>
            <Input 
              value={transferTax}
              onChange={(e) => setTransferTax(e.target.value)}
              type="number"
              min="0"
              max="10"
              className="text-center"
            />
          </div>
        </div>

        {/* Tax Wallet */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Tax Wallet</label>
          <div className="flex items-center gap-2">
            <Input 
              value={taxWallet}
              onChange={(e) => setTaxWallet(e.target.value)}
              className="font-mono"
              placeholder="Enter tax wallet address"
            />
            <Select value={allTax} onValueChange={setAllTax}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tax</SelectItem>
                <SelectItem value="individual">Individual</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <p className="text-sm text-gray-600">
            Transaction taxes will be automatically sent to this specified wallet address.
          </p>
          
          {/* Tax Tags */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="px-3 py-1">
              Buy Tax x
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              Sell Tax x
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              Transfer Tax x
            </Badge>
          </div>
          
          <Button variant="outline" size="sm" className="text-blue-600 hover:text-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Add tax Wallets
          </Button>
        </div>

        {/* Development Tooltip */}
        <div className="relative">
          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <p className="text-sm text-green-800 font-medium">Development</p>
                <p className="text-sm text-green-700">
                  When &apos;All Tax&apos; is selected you can&apos;t add multiple wallets. Once all tax is changed to individual (buy, sell, transfer) you can multiple.
                </p>
              </div>
            </div>
          </div>
          {/* Dashed line connecting to All Tax dropdown */}
          <div className="absolute top-0 left-32 w-0.5 h-8 bg-green-300 border-l border-dashed border-green-400"></div>
        </div>

        {/* Action Button */}
        <Button className="w-full bg-orange-500 hover:bg-orange-600 h-12 text-lg">
          Change Tax
        </Button>
      </CardContent>
    </Card>
  )
}

export default ChangeTax
