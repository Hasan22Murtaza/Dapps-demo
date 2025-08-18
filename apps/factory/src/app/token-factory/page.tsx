import { Navbar } from "@/components/Navbar";
import TokenFactory from "@/components/TokenFactory";

const TokenFactoryPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <TokenFactory />
    </div>
  );
};

export default TokenFactoryPage;