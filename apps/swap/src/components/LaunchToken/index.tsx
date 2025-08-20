import React from "react";
import { Button } from "../ui/button";

const LaunchToken = () => {
  return (
    <div className="h-56 w-full bg-black lg:px-2 px-6 py-12">
         <div className="flex lg:flex-row flex-col justify-between items-center gap-4 lg:gap-0 w-full">
            <div className="w-full flex flex-col justify-center items-center gap-2 lg:gap-4 lg:w-1/2">
                <h1 className="text-2xl lg:text-4xl font-bold lg:mr-2 text-white leading-tight lg:text-left">
                Launch Your Token?
                </h1>
                <p className="text-sm lg:text-xl text-white lg:mb-2 lg:mr-14 text-left">
                List it instantly in HyperVent swap
                </p>
            </div>
            <div className="w-full flex justify-center items-center lg:w-1/2">
                <Button className="bg-[#FF886D] outline-none py-4  px-12 text-black">Launch Token</Button>
            </div>
        </div>
    </div>
  );
};

export default LaunchToken;
