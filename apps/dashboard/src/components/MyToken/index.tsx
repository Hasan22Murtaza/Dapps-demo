'use client'
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Copy, MoreHorizontal, ExternalLink, TrendingUp, TrendingDown, Leaf } from 'lucide-react'

const MyToken = () => {
  const [hasTokens, setHasTokens] = useState(true) // Changed to true to show tokens by default

  // Sample token data based on the Figma design
  const tokens = [
    {
      id: 1,
      name: 'FYRE FYRE',
      icon: '🔥',
      chain: 'Eth',
      contract: 'keeta_anp...64675su',
      supply: '1,000,000,000',
      price: '$90,000.26',
      change24h: -2.45,
      explorer: 'View on Explorer'
    },
    {
      id: 2,
      name: 'FYRE FYRE',
      icon: '🔥',
      chain: 'Eth',
      contract: 'keeta_anp...64675su',
      supply: '1,000,000,000',
      price: '$0.32',
      change24h: 9.12,
      explorer: 'View'
    },
    {
      id: 3,
      name: 'FYRE FYRE',
      icon: '🔥',
      chain: 'Eth',
      contract: 'keeta_anp...64675su',
      supply: '1,000,000,000',
      price: '$0.25',
      change24h: 11.76,
      explorer: 'View on Explorer'
    },
    {
      id: 4,
      name: 'FYRE FYRE',
      icon: '🔥',
      chain: 'Eth',
      contract: 'keeta_anp...64675su',
      supply: '1,000,000,000',
      price: '$0.25',
      change24h: 8.88,
      explorer: 'View on Explorer'
    }
  ]

  if (!hasTokens) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Tokens</h1>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="bg-gray-800 text-white hover:bg-gray-700">
              Create Liquidity Pool
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600">
              Create New Token
            </Button>
          </div>
        </div>

        {/* No Tokens State */}
        <div className="flex flex-col items-center justify-center py-20">
          <div className="relative">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-6xl text-orange-500">$</span>
            </div>
            {/* Sparkle icons around the circle */}
            <div className="absolute -top-2 -left-2 w-4 h-4 bg-orange-400 rounded-full opacity-60"></div>
            <div className="absolute -top-4 right-4 w-3 h-3 bg-orange-400 rounded-full opacity-60"></div>
            <div className="absolute -bottom-2 right-2 w-2 h-2 bg-orange-400 rounded-full opacity-60"></div>
            <div className="absolute -bottom-4 left-6 w-3 h-3 bg-orange-400 rounded-full opacity-60"></div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mt-6">No Tokens</h2>
          <p className="text-gray-500 text-lg mt-2">You dont own any tokens yet.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Tokens</h1>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="bg-gray-800 text-white hover:bg-gray-700">
            Create Liquidity Pool
          </Button>
          <Button className="bg-orange-500 hover:bg-orange-600">
            Create New Token
          </Button>
        </div>
      </div>

      {/* Tokens Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-b">
                <TableHead className="w-12 text-gray-700 font-medium">#</TableHead>
                <TableHead className="text-gray-700 font-medium">Tokens</TableHead>
                <TableHead className="text-gray-700 font-medium">Chain</TableHead>
                <TableHead className="text-gray-700 font-medium">Contract</TableHead>
                <TableHead className="text-gray-700 font-medium">Supply</TableHead>
                <TableHead className="text-gray-700 font-medium">Price</TableHead>
                <TableHead className="text-gray-700 font-medium">24h Change</TableHead>
                <TableHead className="text-gray-700 font-medium">Chain</TableHead>
                <TableHead className="text-gray-700 font-medium">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tokens.map((token, index) => (
                <TableRow key={token.id} className="border-b hover:bg-gray-50">
                  <TableCell className="font-medium text-gray-700">{index + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center">
                        <Leaf className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="font-medium text-gray-700">{token.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700">{token.chain}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-700 font-mono text-sm">{token.contract}</span>
                      <button className="text-gray-400 hover:text-gray-600">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700">{token.supply}</TableCell>
                  <TableCell className="font-medium text-gray-700">{token.price}</TableCell>
                  <TableCell>
                    <div className={`flex items-center gap-1 ${
                      token.change24h >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {token.change24h >= 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span className="font-medium">
                        {token.change24h >= 0 ? '▲' : '▼'} {Math.abs(token.change24h)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {token.explorer === 'View' ? (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View pool address
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <span className="mr-2">✏️</span>
                            Edit Token
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    ) : (
                      <a 
                        href="#" 
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1"
                      >
                        {token.explorer}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View pool address
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <span className="mr-2">✏️</span>
                          Edit Token
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default MyToken