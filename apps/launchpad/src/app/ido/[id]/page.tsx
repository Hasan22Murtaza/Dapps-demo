import { Navbar } from "@/components/Navbar";
import IDODetails from "@/components/ido-details";

interface IDODetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function IDODetailsPage({ params }: IDODetailsPageProps) {
  const { id } = await params;
  
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <IDODetails idoId={id} />
    </div>
  );
}
