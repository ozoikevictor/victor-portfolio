"use client";

import { useEffect, useState } from "react";

export default function CursorEffect() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      {/* Small Dot */}
      <div
        className="pointer-events-none fixed z-[9999] h-3 w-3 rounded-full bg-cyan-400"
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Glow Ring */}
      <div
        className="pointer-events-none fixed z-[9998] h-12 w-12 rounded-full border border-cyan-400/70 transition-all duration-100"
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
        }}
      />
    </>
  );
}