'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ExternalLink, Copy, CheckCircle, XCircle, Globe, MessageCircle, FileText, User, Coins } from 'lucide-react'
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
  const [hasWithdrawn, setHasWithdrawn] = useState(false)
  const [withdrawnAmount, setWithdrawnAmount] = useState(0)

  const handleWithdraw = (amount: number) => {
    setWithdrawnAmount(amount)
    setHasWithdrawn(true)
    setIsWithdrawModalOpen(false)
    toast.success('Withdrawal Successful', {
      description: `Successfully withdrawn ${amount.toLocaleString()} USDT to your wallet.`
    })
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard')
  }

  const progressPercentage = (launchpadData.sale.raised / 100000) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumbs */}
        <div className="mb-6">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li className="inline-flex items-center">
                <a href="#" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600">
                  Launchpad
                </a>
              </li>
              <li>
                <div className="flex items-center">
                  <span className="mx-2 text-gray-400">/</span>
                  <span className="text-sm font-medium text-gray-500">Token Details</span>
                </div>
              </li>
            </ol>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Token Details Card */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl">{launchpadData.token.icon}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h1 className="text-xl font-bold text-gray-900">
                          {launchpadData.token.name} ({launchpadData.token.symbol})
                        </h1>
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive" className="text-xs">
                            <XCircle className="w-3 h-3 mr-1" />
                            Ended
                          </Badge>
                          <Badge variant="default" className="text-xs bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                        <span>{launchpadData.token.creator}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => copyToClipboard(launchpadData.token.creator)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Token Price</div>
                    <div className="text-lg font-bold text-gray-900">{launchpadData.token.price}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {launchpadData.token.description}
                    </p>
                  </div>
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
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Progress</span>
                    <span className="text-sm font-medium text-gray-900">
                      {launchpadData.sale.raised.toLocaleString()} / 100,000 USDT
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                  <div className="text-right mt-1">
                    <span className="text-sm text-gray-600">{progressPercentage.toFixed(0)}%</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-sm text-gray-600">Raised (USDT)</div>
                    <div className="font-medium text-gray-900">${launchpadData.sale.raised.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Total Allocation</div>
                    <div className="font-medium text-gray-900">{launchpadData.sale.totalAllocation}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Participants</div>
                    <div className="font-medium text-gray-900">{launchpadData.sale.participants}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Claims and Distribution Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Claims and Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-600">Tokens Claimed</div>
                    <div className="font-medium text-gray-900">{launchpadData.sale.tokensClaimed}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Tokens Unclaimed</div>
                    <div className="font-medium text-gray-900">{launchpadData.sale.tokensUnclaimed}</div>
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
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">Raised</div>
                    <div className="font-medium text-gray-900">${launchpadData.summary.raised.toLocaleString()}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">5% Platform Fee</div>
                    <div className="font-medium text-gray-900">${launchpadData.summary.platformFee.toLocaleString()}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">
                      {hasWithdrawn ? 'Withdrawn' : 'Available to Withdraw'}
                    </div>
                    <div className="font-medium text-gray-900">
                      {hasWithdrawn 
                        ? `$${withdrawnAmount.toLocaleString()}` 
                        : `$${launchpadData.summary.availableToWithdraw.toLocaleString()}`
                      }
                    </div>
                  </div>
                  {hasWithdrawn && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-600">Available to Withdraw</div>
                      <div className="font-medium text-gray-900">
                        ${(launchpadData.summary.availableToWithdraw - withdrawnAmount).toLocaleString()}
                      </div>
                    </div>
                  )}
                </div>
                
                {!hasWithdrawn && (
                  <Button 
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                    onClick={() => setIsWithdrawModalOpen(true)}
                  >
                    Withdraw (${launchpadData.summary.availableToWithdraw.toLocaleString()})
                  </Button>
                )}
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
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-900">{launchpadData.token.website}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-gray-500" />
                    <div className="flex gap-2">
                      {launchpadData.token.socials.map((social: string, index: number) => (
                        <span key={index} className="text-sm text-gray-900">{social}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-900">Whitepaper</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Coins className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-900">{launchpadData.token.tokenAddress}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-gray-500" />
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-900">{launchpadData.token.creator}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        onClick={() => copyToClipboard(launchpadData.token.creator)}
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Name</div>
                        <div className="font-medium text-gray-900">{launchpadData.token.name}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Symbol</div>
                        <div className="font-medium text-gray-900">{launchpadData.token.symbol}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Supply</div>
                        <div className="font-medium text-gray-900">{launchpadData.token.supply}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Token Sale Amount</div>
                        <div className="font-medium text-gray-900">{launchpadData.token.tokenSaleAmount}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t space-y-3">
                    <div>
                      <div className="text-sm text-gray-600">Price per token</div>
                      <div className="font-medium text-gray-900">{launchpadData.token.pricePerToken}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Listing on</div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-orange-600">{launchpadData.token.listingOn}</span>
                        <ExternalLink className="w-4 h-4 text-orange-600" />
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Network</div>
                      <div className="font-medium text-gray-900">{launchpadData.token.network}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Accepted Currency</div>
                      <div className="font-medium text-gray-900">{launchpadData.token.acceptedCurrency}</div>
                    </div>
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
