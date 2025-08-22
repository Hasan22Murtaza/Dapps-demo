'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { MoreHorizontal, ChevronRight, Clock, CheckCircle, XCircle, AlertCircle, TrendingUp, ExternalLink } from 'lucide-react'

const LaunchpadManager = () => {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('raise')

  // Sample IDO data based on the Figma design
  const idoData = [
    {
      id: 1,
      token: 'FYRE FYRE',
      totalAllocation: '500,000 FYRE',
      softCap: '10,000 USDT',
      hardCap: '100,000 USDT',
      duration: '12:00 17/8/2025 - 12:00 20/8/2025',
      status: 'Pending',
      participants: '2000',
      icon: '🔥'
    },
    {
      id: 2,
      token: 'FYRE FYRE',
      totalAllocation: '500,000 FYRE',
      softCap: '10,000 USDT',
      hardCap: '100,000 USDT',
      duration: '12:00 17/8/2025 - 12:00 20/8/2025',
      status: 'Approved',
      participants: '3000',
      icon: '🔥'
    },
    {
      id: 3,
      token: 'FYRE FYRE',
      totalAllocation: '500,000 FYRE',
      softCap: '10,000 USDT',
      hardCap: '100,000 USDT',
      duration: '12:00 17/8/2025 - 12:00 20/8/2025',
      status: 'Rejected',
      participants: '4500',
      icon: '🔥'
    },
    {
      id: 4,
      token: 'FYRE FYRE',
      totalAllocation: '500,000 FYRE',
      softCap: '10,000 USDT',
      hardCap: '100,000 USDT',
      duration: '12:00 17/8/2025 - 12:00 20/8/2025',
      status: 'Pending Approval',
      participants: '6000',
      icon: '🔥'
    },
    {
      id: 5,
      token: 'FYRE FYRE',
      totalAllocation: '500,000 FYRE',
      softCap: '10,000 USDT',
      hardCap: '100,000 USDT',
      duration: '12:00 17/8/2025 - 12:00 20/8/2025',
      status: 'In progress',
      participants: '7500',
      icon: '🔥'
    },
    {
      id: 6,
      token: 'FYRE FYRE',
      totalAllocation: '500,000 FYRE',
      softCap: '10,000 USDT',
      hardCap: '100,000 USDT',
      duration: '12:00 17/8/2025 - 12:00 20/8/2025',
      status: 'Rejected',
      participants: '9000',
      icon: '🔥'
    }
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'Rejected':
        return <XCircle className="w-4 h-4 text-red-600" />
      case 'Pending':
        return <AlertCircle className="w-4 h-4 text-orange-600" />
      case 'Pending Approval':
        return <AlertCircle className="w-4 h-4 text-orange-600" />
      case 'In progress':
        return <Clock className="w-4 h-4 text-blue-600" />
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800'
      case 'Rejected':
        return 'bg-red-100 text-red-800'
      case 'Pending':
        return 'bg-orange-100 text-orange-800'
      case 'Pending Approval':
        return 'bg-orange-100 text-orange-800'
      case 'In progress':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Launchpad Manager</h1>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="bg-orange-500 hover:bg-orange-600">
              Start Launch
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Clock className="mr-2 h-4 w-4" />
              Speed Launch
            </DropdownMenuItem>
            <DropdownMenuItem>
              <TrendingUp className="mr-2 h-4 w-4" />
              Speed Raise
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('raise')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'raise'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Raise IDO
        </button>
        <button
          onClick={() => setActiveTab('speed')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'speed'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Speed
        </button>
      </div>

      {/* Test Navigation Button */}
      <div className="mb-4 space-y-2">
        <Button 
          onClick={() => {
            console.log('Test navigation to launchpad/1')
            router.push('/launchpad/1')
          }}
          variant="outline"
        >
          Test Navigation to Launchpad ID 1
        </Button>
        <Button 
          onClick={() => {
            console.log('Force navigation to launchpad/1')
            window.location.href = '/launchpad/1'
          }}
          variant="outline"
          className="ml-2"
        >
          Force Navigation (window.location)
        </Button>
      </div>

      {/* IDO Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-b">
                <TableHead className="w-12 text-gray-600 font-medium">#</TableHead>
                <TableHead className="text-gray-600 font-medium">Tokens</TableHead>
                <TableHead className="text-gray-600 font-medium">Total Allocation</TableHead>
                <TableHead className="text-gray-600 font-medium">Soft Cap</TableHead>
                <TableHead className="text-gray-600 font-medium">Hard Cap</TableHead>
                <TableHead className="text-gray-600 font-medium">Duration</TableHead>
                <TableHead className="text-gray-600 font-medium">Status</TableHead>
                <TableHead className="text-gray-600 font-medium">Participants</TableHead>
                <TableHead className="text-gray-600 font-medium">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {idoData.map((ido) => (
                <TableRow 
                  key={ido.id} 
                  className="border-b hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => {
                    console.log('Navigating to launchpad:', ido.id)
                    console.log('Current URL before navigation:', window.location.href)
                    router.push(`/launchpad/${ido.id}`)
                    console.log('Navigation command sent to router')
                  }}
                >
                  <TableCell className="font-medium text-gray-900 cursor-pointer">{ido.id}</TableCell>
                  <TableCell className="cursor-pointer">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                        <span className="text-lg">{ido.icon}</span>
                      </div>
                      <span className="font-medium text-gray-900">{ido.token}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600 cursor-pointer">{ido.totalAllocation}</TableCell>
                  <TableCell className="text-gray-600 cursor-pointer">{ido.softCap}</TableCell>
                  <TableCell className="text-gray-600 cursor-pointer">{ido.hardCap}</TableCell>
                  <TableCell className="text-gray-600 text-sm cursor-pointer">{ido.duration}</TableCell>
                  <TableCell className="cursor-pointer">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(ido.status)}`}>
                      {getStatusIcon(ido.status)}
                      {ido.status}
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600 cursor-pointer">{ido.participants}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 p-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                          <span className="mr-2">✏️</span>
                          Edit IDO
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                          <span className="mr-2">📊</span>
                          View Analytics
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

export default LaunchpadManager