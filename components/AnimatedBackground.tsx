"use client";

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 -z-20 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(8,47,73,0.55),rgba(2,6,23,0.95)_45%,rgba(15,23,42,0.92))]" />
      <div className="absolute inset-0 opacity-25 bg-[radial-gradient(rgba(34,211,238,0.22)_1px,transparent_1px)] [background-size:32px_32px]" />
    </div>
  );
}
