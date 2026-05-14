import React from 'react';

const SectionSkeleton = () => {
  return (
    <div className="w-full min-h-[40vh] py-20 px-6 lg:px-12 flex flex-col gap-8">
      <div className="w-1/3 h-10 bg-white/5 rounded-lg animate-shimmer" />
      <div className="w-full h-64 bg-white/5 rounded-2xl animate-shimmer" />
      <div className="flex gap-4">
        <div className="w-32 h-10 bg-white/5 rounded-full animate-shimmer" />
        <div className="w-32 h-10 bg-white/5 rounded-full animate-shimmer" />
      </div>
    </div>
  );
};

export default SectionSkeleton;
