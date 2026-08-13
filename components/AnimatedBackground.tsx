"use client";

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 -z-20 overflow-hidden">
      {/* Gradient Blob 1 */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/30 rounded-full blur-3xl animate-blob" />

      {/* Gradient Blob 2 */}
      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl animate-blob animation-delay-2000" />

      {/* Gradient Blob 3 */}
      <div className="absolute bottom-0 left-1/3 w-[450px] h-[450px] bg-purple-500/20 rounded-full blur-3xl animate-blob animation-delay-4000" />
    </div>
  );
}