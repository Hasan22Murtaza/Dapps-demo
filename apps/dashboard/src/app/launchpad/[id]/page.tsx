import { Navbar } from '@/components/Navbar'
import LaunchpadDetailsClient from './LaunchpadDetailsClient'

interface LaunchpadDetailsProps {
  params: Promise<{
    id: string
  }>
}

const LaunchpadDetails = async ({ params }: LaunchpadDetailsProps) => {
  const { id } = await params

  // Sample data based on the second Figma design
  const launchpadData = {
    id: id,
    token: {
      name: 'Hypervent',
      symbol: 'HVT',
      icon: '🐦',
      price: '$0.00134',
      creator: '0x28...277',
      description: 'From the year 1990s, Hypervent users share the fair, unique, and free... new users to Hypervent community. From show, you can create and share energy. Click is user-friendly.',
      supply: '10,000,000 HVT',
      tokenSaleAmount: '10,000,000 HVT',
      pricePerToken: '0.000000000000000001 USDT',
      network: 'Keeta',
      acceptedCurrency: 'USDT',
      website: 'hypervent.one',
      socials: ['X', 'Telegram', 'Discord'],
      tokenAddress: '0x28...277',
      listingOn: 'Hypervent'
    },
    sale: {
      startDate: '15.08.2024 10:00',
      endDate: '15.08.2024 10:00',
      softCap: '100,000 USDT',
      hardCap: '500,000 USDT',
      raised: 90000,
      totalAllocation: '10,000,000 HVT',
      participants: '2,354',
      tokensClaimed: '100,000 HVT',
      tokensUnclaimed: '400,000 HVT'
    },
    summary: {
      raised: 10000,
      platformFee: 1000,
      availableToWithdraw: 20000
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <LaunchpadDetailsClient id={id} launchpadData={launchpadData} />
    </div>
  )
}

export default LaunchpadDetails
