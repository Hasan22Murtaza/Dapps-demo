'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { X, Copy } from 'lucide-react'

interface WithdrawModalProps {
  isOpen: boolean
  onClose: () => void
  onWithdraw: (amount: number) => void
  amount: number
}

const WithdrawModal = ({ isOpen, onClose, onWithdraw, amount }: WithdrawModalProps) => {
  const [network, setNetwork] = useState('keeta')
  const [walletAddress, setWalletAddress] = useState('0x4F1a30EA3dD6C8525bd03983a6D52C78dC768476')
  const [fee] = useState(1)

  const handleWithdraw = () => {
    onWithdraw(amount)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="flex items-center justify-between">
          <DialogTitle className="text-lg font-semibold">Withdraw</DialogTitle>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Network Selection */}
          <div className="space-y-2">
            <Label htmlFor="network">Network</Label>
            <Select value={network} onValueChange={setNetwork}>
              <SelectTrigger>
                <SelectValue placeholder="Select network" />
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
                <SelectItem value="ethereum">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">E</span>
                    </div>
                    Ethereum
                  </div>
                </SelectItem>
                <SelectItem value="polygon">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">P</span>
                    </div>
                    Polygon
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Wallet Address */}
          <div className="space-y-2">
            <Label htmlFor="wallet-address">
              Wallet Address <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="wallet-address"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                placeholder="Enter wallet address"
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3"
                onClick={() => copyToClipboard(walletAddress)}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-3">
            <Label>Summary</Label>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Withdraw amount:</span>
                <span className="font-medium">{amount.toLocaleString()} USDT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Fee:</span>
                <span className="font-medium">{fee} USDT</span>
              </div>
              <div className="flex justify-between border-t pt-2">
                <span className="font-medium">Received amount:</span>
                <span className="font-bold text-lg">{(amount - fee).toLocaleString()} USDT</span>
              </div>
            </div>
          </div>

          {/* Withdraw Button */}
          <Button 
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
            onClick={handleWithdraw}
          >
            Withdraw
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default WithdrawModal
