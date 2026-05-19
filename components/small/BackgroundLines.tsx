import React from "react";

const BackgroundLines = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative min-h-screen mx-2 sm:mx-5">
      <div className="absolute inset-y-0 left-0 right-0 border-x border-bordercolor flex w-full pointer-events-none z-0">
        <div className="w-full border-r border-dashed border-bordercolor h-full"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-full"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-full"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-full"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-full"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-full"></div>
        <div className="w-full border-r border-dashed border-bordercolor h-full"></div>
      </div>
      <div
        className="absolute bottom-0 h-20 w-full pointer-events-none z-0"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, white 100%)",
        }}
      />
      <div className="relative w-full z-10">
      {children}
      </div>
    </div>
  );
};

export default BackgroundLines;
