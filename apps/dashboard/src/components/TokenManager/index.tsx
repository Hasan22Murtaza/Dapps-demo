'use client'
import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Flame, Users, Ban, Snowflake, Settings } from 'lucide-react'
import BurnTokens from './tabs/BurnTokens'
import TransferOwnership from './tabs/TransferOwnership'
import RevokeOwnership from './tabs/RevokeOwnership'
import Blacklist from './tabs/Blacklist'
import FreezeUnfreeze from './tabs/FreezeUnfreeze'
import ChangeTax from './tabs/ChangeTax'

const TokenManager = () => {
  const [activeSection, setActiveSection] = useState('burn')

  const sidebarItems = [
    {
      id: 'burn',
      label: 'Burn Tokens',
      icon: Flame,
      description: 'Decrease supply of your ERC20 token'
    },
    {
      id: 'transfer',
      label: 'Transfer Ownership',
      icon: Users,
      description: 'Transfer token ownership to another address'
    },
    {
      id: 'revoke',
      label: 'Revoke Ownership',
      icon: Ban,
      description: 'Revoke ownership privileges'
    },
    {
      id: 'blacklist',
      label: 'Blacklist',
      icon: Ban,
      description: 'Manage blacklisted addresses'
    },
    {
      id: 'freeze',
      label: 'Freeze / Unfreeze',
      icon: Snowflake,
      description: 'Freeze or unfreeze token transfers'
    },
    {
      id: 'tax',
      label: 'Change Tax',
      icon: Settings,
      description: 'Modify token tax settings'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Token Manager</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-0">
              <div className="space-y-1">
                {sidebarItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full text-left p-4 transition-colors ${
                        activeSection === item.id
                          ? 'bg-red-50 border-r-4 border-red-500'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          activeSection === item.id ? 'bg-red-100' : 'bg-gray-100'
                        }`}>
                          <Icon className={`w-5 h-5 ${
                            activeSection === item.id ? 'text-red-600' : 'text-gray-600'
                          }`} />
                        </div>
                        <div>
                          <div className={`font-medium ${
                            activeSection === item.id ? 'text-red-900' : 'text-gray-900'
                          }`}>
                            {item.label}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {item.description}
                          </div>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-3">
          {activeSection === 'burn' && <BurnTokens />}
          {activeSection === 'transfer' && <TransferOwnership />}
          {activeSection === 'revoke' && <RevokeOwnership />}
          {activeSection === 'blacklist' && <Blacklist />}
          {activeSection === 'freeze' && <FreezeUnfreeze />}
          {activeSection === 'tax' && <ChangeTax />}
        </div>
      </div>
    </div>
  )
}

export default TokenManager