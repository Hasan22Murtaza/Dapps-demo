'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Copy } from 'lucide-react'
import { toast } from 'sonner'
import WithdrawModal from '@/components/WithdrawModal'

interface LaunchpadDetailsClientProps {
  id: string
  launchpadData: {
    id: string
    token: {
      name: string
      symbol: string
      icon: string
      price: string
      creator: string
      description: string
      supply: string
      tokenSaleAmount: string
      pricePerToken: string
      network: string
      acceptedCurrency: string
      website: string
      socials: string[]
      tokenAddress: string
      listingOn: string
    }
    sale: {
      startDate: string
      endDate: string
      softCap: string
      hardCap: string
      raised: number
      totalAllocation: string
      participants: string
      tokensClaimed: string
      tokensUnclaimed: string
    }
    summary: {
      raised: number
      platformFee: number
      availableToWithdraw: number
    }
  }
}

const LaunchpadDetailsClient = ({ launchpadData }: LaunchpadDetailsClientProps) => {
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false)

  const handleWithdraw = (amount: number) => {
    setIsWithdrawModalOpen(false)
    toast.success('Withdrawal Successful', {
      description: `Successfully withdrawn ${amount.toLocaleString()} USDT to your wallet.`
    })
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Project Configuration - RaiseLaunch</h1>
          <p className="text-sm text-gray-600 mt-2">🚀 This is the LAUNCHPAD details page for ID: {launchpadData.id}</p>
        </div>

        {/* Internal Navigation Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
            <div className="flex space-x-6">
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Dashboard</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Swap</a>
              <a href="#" className="text-orange-600 font-medium text-sm border-b-2 border-orange-600 pb-1">Launchpad</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Referrals</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Help</a>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-gray-600 hover:text-gray-900">
                <span className="sr-only">Notifications</span>
                <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
              </button>
              <button className="text-gray-600 hover:text-gray-900">
                <span className="sr-only">Settings</span>
                <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
              </button>
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-xs text-gray-600">
                0x28...277
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Token Identification Card */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">{launchpadData.token.icon}</span>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">
                      {launchpadData.token.name} ({launchpadData.token.symbol})
                    </h1>
                    <div className="text-sm text-gray-600">{launchpadData.token.website}</div>
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    <span className="text-sm text-gray-600">{launchpadData.token.symbol}</span>
                    <Badge className="bg-green-100 text-green-800 text-xs">Live</Badge>
                    <span className="text-sm text-gray-600 font-mono">{launchpadData.token.creator}</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {launchpadData.token.description}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Sale Overview Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Sale Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-600">Start Date</div>
                    <div className="font-medium text-gray-900">{launchpadData.sale.startDate}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">End Date</div>
                    <div className="font-medium text-gray-900">{launchpadData.sale.endDate}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Soft Cap</div>
                    <div className="font-medium text-gray-900">{launchpadData.sale.softCap}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Hard Cap</div>
                    <div className="font-medium text-gray-900">{launchpadData.sale.hardCap}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Total Tokens</div>
                    <div className="font-medium text-gray-900">{launchpadData.sale.totalAllocation}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Percentage Sold</div>
                    <div className="font-medium text-gray-900">90%</div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Progress</span>
                    <span className="text-sm font-medium text-gray-900">90%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Token Allocation Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Token Allocation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Public Sale</span>
                    <div className="text-right">
                      <div className="font-medium text-gray-900">5,000,000 HVT</div>
                      <div className="text-sm text-gray-600">50%</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Team</span>
                    <div className="text-right">
                      <div className="font-medium text-gray-900">3,000,000 HVT</div>
                      <div className="text-sm text-gray-600">30%</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Marketing</span>
                    <div className="text-right">
                      <div className="font-medium text-gray-900">1,000,000 HVT</div>
                      <div className="text-sm text-gray-600">10%</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Advisors</span>
                    <div className="text-right">
                      <div className="font-medium text-gray-900">1,000,000 HVT</div>
                      <div className="text-sm text-gray-600">10%</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Summary Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <div className="text-sm text-gray-600">Total Raised</div>
                    <div className="font-medium text-gray-900">10,000 USDT</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <div className="text-sm text-gray-600">Soft Cap</div>
                    <div className="font-medium text-gray-900">5,000 USDT</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <div className="text-sm text-gray-600">Available to Distribute</div>
                    <div className="font-medium text-gray-900">20,000 USDT</div>
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                  onClick={() => setIsWithdrawModalOpen(true)}
                >
                  Withdraw 1000 USDT
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Project Info Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Project Info</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Status</span>
                    <span className="text-sm text-green-600 font-medium">Active</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Token Address</span>
                    <div className="flex items-center gap-1">
                      <span className="text-sm text-gray-700 font-mono">{launchpadData.token.creator}</span>
                      <button 
                        className="text-gray-400 hover:text-gray-600"
                        onClick={() => copyToClipboard(launchpadData.token.creator)}
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Creator</span>
                    <div className="flex items-center gap-1">
                      <span className="text-sm text-gray-700 font-mono">{launchpadData.token.creator}</span>
                      <button 
                        className="text-gray-400 hover:text-gray-600"
                        onClick={() => copyToClipboard(launchpadData.token.creator)}
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Name</span>
                    <span className="text-sm text-gray-900 font-medium">{launchpadData.token.name}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Symbol</span>
                    <span className="text-sm text-gray-900 font-medium">{launchpadData.token.symbol}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Supply</span>
                    <span className="text-sm text-gray-900 font-medium">{launchpadData.token.supply}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Sale Tokens</span>
                    <span className="text-sm text-gray-900 font-medium">{launchpadData.sale.totalAllocation}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Price per token</span>
                    <span className="text-sm text-gray-900 font-medium">{launchpadData.token.pricePerToken}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Listing on</span>
                    <span className="text-sm text-orange-600 font-medium">{launchpadData.token.listingOn}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Required KYC</span>
                    <span className="text-sm text-gray-900 font-medium">False</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Restricted countries</span>
                    <span className="text-sm text-gray-900 font-medium">None</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <WithdrawModal
        isOpen={isWithdrawModalOpen}
        onClose={() => setIsWithdrawModalOpen(false)}
        onWithdraw={handleWithdraw}
        amount={launchpadData.summary.availableToWithdraw}
      />
    </div>
  )
}

export default LaunchpadDetailsClient
