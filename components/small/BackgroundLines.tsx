import React from "react";

const BackgroundLines = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative min-h-screen mx-2 sm:mx-5 overflow-x-hidden">
      <div className="absolute border-x border-bordercolor flex w-full">
        <div className="w-full border-r border-dashed border-bordercolor h-screen"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-screen"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-screen"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-screen"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-screen"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-screen"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-screen"></div>
      </div>
      <div
        className="absolute bottom-0 h-20 w-full pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, white 100%)",
        }}
      />
      <div className="absolute w-full h-full z-1 top-0 left-0">
      {children}
      </div>
    </div>
  );
};

export default BackgroundLines;
