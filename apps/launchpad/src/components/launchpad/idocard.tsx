import { CheckCircle } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface IDOProject {
  id: string;
  name: string;
  image: StaticImageData;
  abbr: string;
  tokenPrice: string;
  type: "soft" | "hard";
  targetAmount: string;
  raisedAmount: string;
  totalAllocation: string;
  participants: number;
  duration: string;
  status: "live" | "upcoming" | "ended";
  progress: number;
  timeLeft: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
  chain: string;
  isVerified: boolean;
  logo: string;
}

interface IDOCardProps {
  project: IDOProject;
}

const IDOCard = ({ project }: IDOCardProps) => {
  const getStatusColor = () => {
    switch (project.status) {
      case "live":
        return "bg-green-100 text-green-800";
      case "upcoming":
        return "bg-orange-100 text-orange-800";
      case "ended":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getChainColor = () => {
    switch (project.chain.toLowerCase()) {
      case "bsc":
        return "bg-yellow-100 text-yellow-800";
      case "hvt":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Link href={`/ido/${project.id}`} className="block">
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer">
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 flex items-center justify-center text-white font-bold text-lg">
            <Image
              src={project.image}
              alt={project.name}
              width={48}
              height={48}
            />
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-black text-lg">
                {project.name}{" "}
                <span className="text-gray-500 font-normal">
                  ({project.abbr})
                </span>
              </h3>
            </div>
            <div className="text-sm text-gray-600">
              Token Price:{" "}
              <span className="font-semibold">{project.tokenPrice}</span>
            </div>
            <div className="flex space-x-2">
              <span
                className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor()}`}
              >
                {project.status.charAt(0).toUpperCase() +
                  project.status.slice(1)}
              </span>
              {project.isVerified && (
                <span
                  className={`px-2 py-1 rounded-md text-xs font-medium border border-gray-200 text-gray-700 flex items-center gap-2`}
                >
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="hidden lg:block">Verified</span>
                  {/* <span className="block lg:hidden">V</span> */}
                </span>
              )}
              <span
                className={`px-2 py-1 rounded-md text-xs font-medium ${getChainColor()}`}
              >
                {project.chain}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Type and Target Amount */}
      <div className="mb-2">
        <div className="text-sm text-gray-500 mb-1">
          {project.type.charAt(0).toUpperCase() + project.type.slice(1)} /{" "}
          {project.type === "hard" ? "Hard" : "Soft"}
        </div>
        <div className="text-2xl font-bold text-black">
          {project.targetAmount}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-2">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">
            {project.raisedAmount} / {project.targetAmount}
          </span>
          <span className="text-sm font-medium text-orange-600">
            {project.progress}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-orange-400 to-red-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${project.progress}%` }}
          ></div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 mb-2 text-left border-b border-gray-200 pb-4">
        <div>
          <div className="text-xs text-gray-500 mb-1">Raised (USDT)</div>
          <div className="text-sm font-medium text-black">
            {project.raisedAmount}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500 mb-1">Total Allocation</div>
          <div className="text-sm font-medium text-black">
            {project.totalAllocation}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500 mb-1">Participants</div>
          <div className="text-sm font-medium text-black">
            {project.participants}
          </div>
        </div>
      </div>

      {/* Duration */}
      <div className="mb-2 flex justify-between items-center">
        <div className="text-base text-gray-500">Duration</div>
        <div className="text-base font-medium text-black">
          {project.duration}
        </div>
      </div>

      {/* Countdown Timer */}
      <div className="mb-2 grid lg:grid-cols-3 grid-cols-2 lg:gap-4 gap-2 items-center">
        <div className="text-sm text-gray-500 col-span-1">
          {project.status === "live" && "IDO ENDS IN"}
          {project.status === "upcoming" && "IDO STARTS IN"}
          {project.status === "ended" && "IDO ENDED"}
        </div>
          <div className="grid grid-cols-4 gap-2 text-left col-span-2">
            <div className="bg-gray-200 rounded-md px-4 py-1">
              <div className="text-lg font-bold text-black">
                {project.timeLeft.days}
              </div>
              <div className="text-xs text-gray-500">Days</div>
            </div>
            <div className="bg-gray-200 rounded-md px-4 py-1">
              <div className="text-lg font-bold text-black">
                {project.timeLeft.hours}
              </div>
              <div className="text-xs text-gray-500">Hours</div>
            </div>
            <div className="bg-gray-200 rounded-md px-4 py-1">
              <div className="text-lg font-bold text-black">
                {project.timeLeft.minutes}
              </div>
              <div className="text-xs text-gray-500">Min</div>
            </div>
            <div className="bg-gray-200 rounded-md px-4 py-1">
              <div className="text-lg font-bold text-black">
                {project.timeLeft.seconds}
              </div>
              <div className="text-xs text-gray-500">Secs</div>
            </div>
          </div>
    
      </div>
      </div>
    </Link>
  );
};

export default IDOCard;
