import React from 'react';
import { motion } from 'motion/react';

export const PageSkeleton: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      className="fixed inset-0 z-[60] bg-[#fdfdfd] text-[#1a1a1a] overflow-hidden"
    >
      <div className="min-h-screen p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-12 animate-pulse">
        {/* Skeleton Navbar */}
        <div className="flex items-center justify-between py-4 border-b border-gray-200">
          <div className="w-36 h-6 rounded-md bg-gray-200" />
          <div className="flex items-center space-x-6">
            <div className="w-16 h-4 rounded-md bg-gray-200" />
            <div className="w-16 h-4 rounded-md bg-gray-200" />
            <div className="w-16 h-4 rounded-md bg-gray-200" />
          </div>
        </div>

        {/* Skeleton Hero Card */}
        <div className="w-full min-h-[480px] sm:min-h-[520px] rounded-3xl bg-neutral-900 p-8 sm:p-16 flex flex-col items-center justify-center space-y-6 relative overflow-hidden">
          <div className="w-3/4 sm:w-1/2 h-14 sm:h-24 rounded-2xl bg-neutral-800" />
          <div className="w-36 h-4 rounded-full bg-neutral-800" />
          <div className="w-12 h-12 rounded-full bg-neutral-800 absolute bottom-6" />
        </div>

        {/* Skeleton Work Header */}
        <div className="space-y-3 pt-6">
          <div className="w-24 h-4 rounded bg-gray-200" />
          <div className="w-64 h-8 rounded-lg bg-gray-200" />
        </div>

        {/* Skeleton Work Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div
              key={idx}
              className="rounded-xl border border-gray-200 bg-gray-200 aspect-[16/10] p-6 flex flex-col items-center justify-center text-center space-y-3"
            >
              <div className="w-3/4 h-7 rounded-lg bg-gray-300" />
              <div className="w-1/2 h-4 rounded bg-gray-300" />
              <div className="w-10 h-10 rounded-lg bg-gray-300 mt-2" />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
