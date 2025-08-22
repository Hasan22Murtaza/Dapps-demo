'use client'
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Upload, FileText } from 'lucide-react'

const Blacklist = () => {
  const [action, setAction] = useState('blacklist')
  const [addresses, setAddresses] = useState(`1. BRpyYGfTcqmUYS3vWZLJcVC8qpBCCoejkWFqFjYpLStS
2. 3xpiRd5AWBxs7RicV9oBB6819h9e2HfXF3IryhBJJKKY
3. 5fMNRwzSlVfdsqu9LdJqTPZzUfWZ55BX4AzDj4VVVNLB`)

  const addressCount = addresses.split('\n').filter(line => line.trim().length > 0).length

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Blacklist Addresses</CardTitle>
        <p className="text-sm text-gray-600">
          Maintain security by blacklisting suspicious addresses or restoring trusted ones.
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

        {/* Action Selection */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Action</label>
          <RadioGroup value={action} onValueChange={setAction} className="flex gap-6">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="blacklist" id="blacklist" />
              <Label htmlFor="blacklist" className="text-sm font-medium">Blacklist</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="unblacklist" id="unblacklist" />
              <Label htmlFor="unblacklist" className="text-sm font-medium">Un-blacklist</Label>
            </div>
          </RadioGroup>
        </div>

        {/* Addresses List */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Addresses</label>
          <Textarea 
            value={addresses}
            onChange={(e) => setAddresses(e.target.value)}
            placeholder="Enter addresses (one per line)"
            className="min-h-32 font-mono text-sm"
          />
          <div className="text-red-600 text-sm font-medium">
            No of Addresses: {addressCount} Addresses
          </div>
        </div>

        {/* Separator */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">OR</span>
          </div>
        </div>

        {/* File Upload */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Upload File</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <div className="text-gray-600 mb-2">
              Choose a file or drag & drop it here.
            </div>
            <div className="text-sm text-gray-500 mb-4">
              CSV, TXT formats, up to 5 MB.
            </div>
            <Button variant="outline" className="bg-white">
              Browse File
            </Button>
          </div>
        </div>

        {/* Action Button */}
        <Button className="w-full bg-red-500 hover:bg-red-600 h-12 text-lg">
          Blacklist Addresses
        </Button>
      </CardContent>
    </Card>
  )
}

export default Blacklist
