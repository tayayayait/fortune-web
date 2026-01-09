import React from "react";

interface MobileContainerProps {
  children: React.ReactNode;
}

export const MobileContainer = ({ children }: MobileContainerProps) => {
  return (
    <div className="min-h-screen w-full bg-[#121212] flex justify-center">
      <div className="w-full max-w-[430px] bg-[#1a1a1a] shadow-2xl overflow-x-hidden min-h-screen relative">
        {children}
      </div>
    </div>
  );
};
