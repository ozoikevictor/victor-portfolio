"use client";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#020617]">
      <div className="flex flex-col items-center">

        {/* Spinning Ring */}
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20"></div>
          <div className="absolute inset-0 rounded-full border-t-4 border-cyan-400 animate-spin"></div>
        </div>

        {/* Name */}
        <h2 className="mt-8 text-3xl font-bold text-white">
          Ozoike <span className="text-cyan-400">Victor</span>
        </h2>

        {/* Subtitle */}
        <p className="mt-2 text-gray-400">
          Loading Portfolio...
        </p>

      </div>
    </div>
  );
}