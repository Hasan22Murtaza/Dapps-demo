import { Navbar } from '@/components/Navbar'
import LaunchpadDetailsClient from './LaunchpadDetailsClient'

interface LaunchpadDetailsProps {
  params: Promise<{
    id: string
  }>
}

const LaunchpadDetails = async ({ params }: LaunchpadDetailsProps) => {
  const { id } = await params

  // Sample data based on the Figma design
  const launchpadData = {
    id: id,
    token: {
      name: 'Hypervent',
      symbol: 'HVT',
      icon: '🐦',
      price: '$0.00134',
      creator: 'keeta_anp...64675u',
      description: 'From the viral "CHICKAWAGGA!" chant that shook TikTok, comes $WAGGA—the internet\'s loudest memecoin. Pure chaos, non-stop memes, and moonshot energy. Chick it, don\'t miss it.',
      supply: '1,000,000 HVT',
      tokenSaleAmount: '1,000,000 HVT',
      pricePerToken: '$0.00134 USDT per HVT',
      network: 'Keeta',
      acceptedCurrency: 'USDT',
      website: 'Website',
      socials: ['X', 'Telegram', 'Discord'],
      tokenAddress: 'TBD',
      listingOn: 'Hypervent.fi'
    },
    sale: {
      startDate: '12:00 17/8/2025',
      endDate: '12:00 20/8/2025',
      softCap: '10,000 USDT',
      hardCap: '100,000 USDT',
      raised: 57000,
      totalAllocation: '500,000 HVT',
      participants: '2,354',
      tokensClaimed: '100,000 HVT',
      tokensUnclaimed: '400,000 HVT'
    },
    summary: {
      raised: 50000,
      platformFee: 1000,
      availableToWithdraw: 49000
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
