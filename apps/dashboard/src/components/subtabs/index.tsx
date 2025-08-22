'use client'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import MyToken from '../MyToken'
import LiquidityManager from '../LiquidityManager'
import LaunchpadManager from '../LaunchpadManager'
import TokenManager from '../TokenManager'
import { ChevronRightIcon } from 'lucide-react'

const SubTabs = () => {
    const [activeTab, setActiveTab] = useState("My Tokens")

    const handleTabClick = (tab: string) => {
        setActiveTab(tab)
    }

    const tabs = [
        {
            label: 'My Tokens',
            id: 'My Tokens'
        },
        {
            label: 'Liquidity Manager',
            id: 'Liquidity Manager'
        },
        {
            label: 'Token Manager',
            id: 'Token Manager'
        },
        {
            label: 'Launchpad Manager',
            id: 'Launchpad Manager'
        }
    ]

    return (
        <div className='bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='flex items-center justify-start border-b border-gray-200 gap-4'>
                {tabs.map((tab, index) => (
                    <button
                        key={index + 1}
                        onClick={() => handleTabClick(tab.id)}
                        className={cn(
                            'text-sm font-medium text-gray-500 hover:text-gray-700 px-4 py-2 transition-colors',
                            activeTab === tab.id && 'text-orange-500 border-b-2 border-orange-500'
                        )}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            
            <div className="my-4 p-6">
                <div className='text-gray-700 text-base font-medium flex items-center gap-2'>
                    Dashboard <ChevronRightIcon className='w-4 h-4' /> {activeTab}
                </div>
            </div>

            <div className="mt-4 p-6">
                {activeTab === 'My Tokens' && <MyToken />}
                {activeTab === 'Liquidity Manager' && <LiquidityManager />}
                {activeTab === 'Launchpad Manager' && <LaunchpadManager />}
                {activeTab === 'Token Manager' && <TokenManager />}
            </div>
        </div>
    )
}

export default SubTabs