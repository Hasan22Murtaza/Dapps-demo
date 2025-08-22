import { Navbar } from "@/components/Navbar";
import TokenDetails from "@/components/token-details";

interface TokenDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function TokenDetailsPage({ params }: TokenDetailsPageProps) {
  const { id } = await params;
  
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <TokenDetails tokenId={id} />
    </div>
  );
}
